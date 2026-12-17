// CV download, toast, mobile nav
function downloadCV() {
  const a = document.createElement("a");
  a.href = "assets/Abdul_Muaid_CV.pdf";
  a.download = "Abdul_Muaid_CV.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast("DOWNLOADING Abdul_Muaid_CV.pdf");
}

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("opacity-0");
  t.classList.add("opacity-100");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.remove("opacity-100"); t.classList.add("opacity-0"); }, 2200);
}

document.getElementById("download-cv-top").addEventListener("click", downloadCV);

// Mobile nav
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});
document.querySelectorAll(".mobile-nav").forEach(a => {
  a.addEventListener("click", () => document.getElementById("mobile-menu").classList.add("hidden"));
});

function esc(s) {
  return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
