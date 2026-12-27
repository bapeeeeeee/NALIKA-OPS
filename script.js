const form = document.getElementById("bookingForm");
const statusMsg = document.getElementById("statusMsg");
const hargaPreview = document.getElementById("hargaPreview");

function fillSelect(id, items) {
  const el = document.getElementById(id);
  el.innerHTML = items.map((v) => `<option value="${v}">${v}</option>`).join("");
}

fillSelect("destinasi", NALIKA_CONFIG.destinasi);
fillSelect("tipe_trip", NALIKA_CONFIG.tipeTrip);
fillSelect("mepo", NALIKA_CONFIG.mepo);

function updatePreview() {
  const key = `${form.destinasi.value}|${form.tipe_trip.value}|${form.mepo.value}`;
  const price = NALIKA_CONFIG.harga[key] || 0;
  hargaPreview.textContent = "Rp " + price.toLocaleString("id-ID");
}

["destinasi", "tipe_trip", "mepo"].forEach((name) => {
  form[name].addEventListener("change", updatePreview);
});
updatePreview();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusMsg.textContent = "Mengirim...";

  const payload = Object.fromEntries(new FormData(form).entries());
  payload.nominal_masuk = Number(payload.nominal_masuk || 0);

  try {
    await fetch(NALIKA_CONFIG.webAppUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    statusMsg.textContent = "Terkirim! Cek tab DATABASE di Google Sheets.";
    form.reset();
    updatePreview();
  } catch (err) {
    statusMsg.textContent = "Gagal kirim: " + err.message;
  }
});
