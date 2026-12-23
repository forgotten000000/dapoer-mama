// Ganti dengan nomor WhatsApp Dapoer Mama (6281371291213)
const NOMOR_WA = "6281371291213";

// 1. Dekorasi Kelopak Emas Melayang Lembut
const petalLayer = document.getElementById("petalLayer");
for (let i = 0; i < 22; i++) {
  const petal = document.createElement("div");
  petal.className = "petal";
  const size = Math.random() * 10 + 6 + "px";
  petal.style.width = size;
  petal.style.height = size;
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = Math.random() * 6 + 6 + "s";
  petal.style.animationDelay = Math.random() * 5 + "s";
  petalLayer.appendChild(petal);
}

// 2. Filter Kategori Katalog Menu
const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card-menu");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.getAttribute("data-kat");
    cards.forEach(card => {
      const kat = card.getAttribute("data-kat");
      card.style.display = (target === "semua" || target === kat) ? "flex" : "none";
    });
  });
});

// 3. Fungsi Umum Kirim Chat ke WhatsApp
function chatWA(pesan) {
  const url = `https://wa.me/6281371291213?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

// 4. Fungsi Tombol Order dari Kartu Menu
function pesanMenu(namaMenu, harga) {
  const teks = `Halo Admin Dapoer Mama 👋\nSaya mau pesan menu dari katalog website:\n• *Menu:* ${namaMenu}\n• *Harga:* ${harga}\n\nMohon info stok & pengirimannya ya 🙏`;
  chatWA(teks);
}

// 5. Fungsi Form Order Cepat ke WhatsApp
function kirimFormWA() {
  const nama = document.getElementById("namaPemesan").value.trim() || "Pelanggan";
  const paket = document.getElementById("pilihPaket").value;
  const catatan = document.getElementById("catatanKartu").value.trim() || "-";

  const teks = `Halo Admin Dapoer Mama 👋\nSaya mau buat pesanan:\n• *Nama:* ${nama}\n• *Pilihan Menu:* ${paket}\n• *Catatan / Ucapan:* ${catatan}\n\nMohon info total & ketersediaannya ya 🙏`;
  chatWA(teks);
}