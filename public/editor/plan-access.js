const localPreview = ["127.0.0.1", "localhost", "::1"].includes(location.hostname);
const planLink = document.getElementById("planAccess");

const state = {
  plan: { id: "free", name: "Free" },
  creditsRemaining: 15,
  creditsAllowance: 15,
  upgradeRequired: false,
  upgradeUrl: "/#pricing",
};

function updatePlanLink() {
  if (!planLink) return;
  const remaining = Math.max(0, Number(state.creditsRemaining) || 0);
  planLink.classList.toggle("is-empty", remaining <= 0);
  planLink.innerHTML = `<span>${state.plan?.name || "Free"}</span><strong>${remaining} ${remaining === 1 ? "credit" : "credits"}</strong>`;
  planLink.href = remaining <= 0 ? state.upgradeUrl : "/account";
}

function ensureUpgradeDialog() {
  let dialog = document.getElementById("upgradeDialog");
  if (dialog) return dialog;
  dialog = document.createElement("dialog");
  dialog.id = "upgradeDialog";
  dialog.className = "upgrade-dialog";
  dialog.innerHTML = `<div class="upgrade-shell"><button class="upgrade-close" type="button" aria-label="Close">×</button><p class="eyebrow">FREE LIMIT REACHED</p><h2>Keep your captions moving.</h2><p>You have used all <strong>${state.creditsAllowance}</strong> Free transcription credits for this month. Your saved project and caption styles are safe.</p><div class="upgrade-actions"><a href="${state.upgradeUrl}" target="_top">Upgrade now <span>→</span></a><button type="button">Not now</button></div><small>Paid plans unlock more monthly transcription credits and watermark-free exports.</small></div>`;
  document.body.append(dialog);
  const close = () => dialog.close();
  dialog.querySelector(".upgrade-close").addEventListener("click", close);
  dialog.querySelector(".upgrade-actions button").addEventListener("click", close);
  dialog.addEventListener("click", event => { if (event.target === dialog) close(); });
  return dialog;
}

function showUpgrade() {
  state.creditsRemaining = 0;
  state.upgradeRequired = true;
  updatePlanLink();
  const dialog = ensureUpgradeDialog();
  if (!dialog.open) dialog.showModal();
}

function updateCredits(remaining) {
  if (!Number.isFinite(Number(remaining))) return;
  state.creditsRemaining = Number(remaining);
  state.upgradeRequired = state.creditsRemaining <= 0;
  updatePlanLink();
}

window.XenvoraPlanAccess = { showUpgrade, updateCredits, state };
window.addEventListener("xenvora:upgrade-required", event => showUpgrade(event.detail?.message));
window.addEventListener("xenvora:credits", event => updateCredits(event.detail?.remaining));

async function loadBilling() {
  if (localPreview) {
    const storedPreviewCredits = sessionStorage.getItem("xenvora-preview-credits");
    const previewRemaining = storedPreviewCredits === null ? NaN : Number(storedPreviewCredits);
    if (Number.isFinite(previewRemaining) && previewRemaining >= 0) state.creditsRemaining = previewRemaining;
    updatePlanLink();
    return;
  }
  try {
    const response = await fetch("/api/billing/status", { cache: "no-store", credentials: "same-origin" });
    if (response.status === 401) return;
    if (!response.ok) throw new Error("Billing status unavailable");
    Object.assign(state, await response.json());
    updatePlanLink();
  } catch {
    planLink?.classList.add("is-unavailable");
  }
}

updatePlanLink();
void loadBilling();
