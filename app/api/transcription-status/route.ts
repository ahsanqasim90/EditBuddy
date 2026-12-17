import { getChatGPTUser } from '@/app/chatgpt-auth';
import { getRuntimeEnvironment } from '@/lib/runtime-env';
export const dynamic='force-dynamic';

const noStore={"Cache-Control":"no-store"};
const productionStatusUrl='https://xenvoradigital.com/api/transcription-status';
const isLocalPreview=(request:Request)=>['127.0.0.1','localhost','::1'].includes(new URL(request.url).hostname);

export async function GET(request:Request){
 if(isLocalPreview(request)){
  try{
   const response=await fetch(productionStatusUrl,{cache:'no-store',signal:AbortSignal.timeout(10000)});
   const state=await response.json() as Record<string,unknown>;
   return Response.json({...state,previewProxy:true},{status:response.status,headers:noStore});
  }catch{
   return Response.json({configured:false,error:'The transcription service could not be reached. Check your connection and retry.'},{status:503,headers:noStore});
  }
 }
 if(!await getChatGPTUser())return Response.json({configured:false,error:'Sign in to Xenvora to check transcription status.'},{status:401,headers:noStore});
 const runtimeEnv=await getRuntimeEnvironment();
 return Response.json({configured:Boolean(runtimeEnv.ELEVENLABS_API_KEY),model:'scribe_v2',romanization:'not_connected',mp4:'not_implemented'},{headers:noStore});
}
