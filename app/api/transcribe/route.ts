import { refundCredits, reserveCredits } from "@/lib/billing";
import { getRuntimeEnvironment } from "@/lib/runtime-env";
import { transcribeAudio } from "@/lib/transcription.mjs";

export const dynamic = "force-dynamic";

const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const supportedLanguages = new Set([
  "auto", "eng", "hin", "urd", "ben", "pan", "snd", "pus", "ara", "fas",
  "tam", "tel", "mar", "guj", "nep", "fra", "spa", "deu", "por", "tur",
  "jpn", "kor", "zho",
]);

const productionTranscribeUrl = "https://xenvoradigital.com/api/transcribe";
const isLocalPreview = (request: Request) =>
  ["127.0.0.1", "localhost", "::1"].includes(new URL(request.url).hostname);

export async function POST(request: Request) {
  const localPreview = isLocalPreview(request);
  const userId = request.headers.get("oai-authenticated-user-id");
  const email = request.headers.get("oai-authenticated-user-email");
  if ((!userId || !email) && !localPreview) return json({ error: "Sign in with ChatGPT to transcribe." }, 401);

  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return json({ error: "Cross-origin requests are not allowed." }, 403);
  }

  const runtimeEnv = await getRuntimeEnvironment();
  const key = runtimeEnv.ELEVENLABS_API_KEY as string | undefined;
  if (!key && !localPreview) {
    return json({
      error: "Server secret ELEVENLABS_API_KEY is missing. Add it in ChatGPT Sites → Xenvora Digital by Edit Buddy → More actions → Settings. Never paste it into this editor or chat.",
      code: "key_missing",
    }, 503);
  }
  if (!request.headers.get("content-type")?.includes("audio/wav")) {
    return json({ error: "Expected audio/wav." }, 415);
  }
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 1_920_100) return json({ error: "Audio exceeds the 60-second limit." }, 413);

  let total = 0;
  const chunks: Uint8Array[] = [];
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "No audio provided." }, 400);
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > 1_920_100) {
      await reader.cancel();
      return json({ error: "Audio exceeds the 60-second limit." }, 413);
    }
    chunks.push(value);
  }

  const language = new URL(request.url).searchParams.get("language") || "auto";
  if (!supportedLanguages.has(language)) return json({ error: "Unsupported speech language." }, 400);

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }

  if (localPreview) {
    try {
      const upstreamUrl = `${productionTranscribeUrl}?language=${encodeURIComponent(language)}`;
      const upstream = await fetch(upstreamUrl, {
        method: "POST",
        headers: { "Content-Type": "audio/wav", "Origin": "https://xenvoradigital.com" },
        body: bytes,
        signal: AbortSignal.timeout(110000),
      });
      const body = await upstream.json() as Record<string, unknown>;
      return json(body, upstream.status);
    } catch (error) {
      return json({
        error: (error as Error).name === "TimeoutError"
          ? "Transcription timed out. Please retry."
          : "The transcription service could not be reached. Check your connection and retry.",
      }, 502);
    }
  }

  const identity = { userId: userId!, email: email! };
  const creditReference = crypto.randomUUID();
  const subscription = await reserveCredits(identity, 1, creditReference);
  if (!subscription) {
    return json({
      error: "You have used all transcription credits for this month. Upgrade your plan or wait for the monthly reset.",
      code: "credits_exhausted",
    }, 402);
  }

  try {
    const result = await transcribeAudio(bytes.buffer, key, language);
    return json({ ...result, billing: { creditsUsed: 1, creditsRemaining: subscription.creditsRemaining } });
  } catch (error) {
    await refundCredits(identity, 1, creditReference);
    const transcriptionError = error as Error & { status?: number };
    return json({
      error: transcriptionError.name === "TimeoutError"
        ? "Transcription timed out. Your credit was returned. Check ElevenLabs usage before retrying."
        : transcriptionError.message,
    }, transcriptionError.status || 400);
  }
}
