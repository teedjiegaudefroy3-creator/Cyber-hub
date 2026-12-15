document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("check-form");
const result = document.getElementById("result");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.textContent = "Vérification en cours…";
  result.style.color = "#aab0bf";
  try {
    const response = await fetch("/api/licenses/validate", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: document.getElementById("license-key").value.trim() })
    });
    const data = await response.json();
    if (response.ok && data.valid) {
      result.textContent = `✓ Licence valide — Offre : ${data.plan}`;
      result.style.color = "#62e2b7";
    } else {
      result.textContent = "✕ Clé invalide, désactivée ou inconnue.";
      result.style.color = "#ff858d";
    }
  } catch {
    result.textContent = "Impossible de joindre le serveur. Réessayez plus tard.";
    result.style.color = "#ff858d";
  }
});