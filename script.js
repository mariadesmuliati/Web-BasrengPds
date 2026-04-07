// ============================================================
//  BASRENGPDS TBH — script.js
//
//  CARA TAMBAH PRODUK:
//  1. Masukkan foto ke folder  foto/
//  2. Tambah objek baru di array products di bawah
//  3. Isi  img: "foto/nama-file-foto.jpg"
//  4. Simpan → langsung tampil di web!
// ============================================================


// ── NOMOR WA & PESAN OTOMATIS ──────────────────────────────
// Ganti dengan nomor WA aktif (format: 62 + nomor tanpa 0 depan)
const NOMOR_WA = "6282259190104";

const PESAN_WA = encodeURIComponent(
  "Halo Basrengpds TBH! 😋\nSaya mau order cemilan nih!\n\n" +
  "Nama      : \n" +
  "Produk    : \n" +
  "Jumlah    : \n" +
  "Level Pedas: \n" +
  "Alamat/COD: "
);

// Link WA siap pakai
const LINK_WA = `https://wa.me/${NOMOR_WA}?text=${PESAN_WA}`;


// ── DATA PRODUK ─────────────────────────────────────────────
// Untuk tambah produk: copy salah satu objek { ... } di bawah,
// paste setelah koma terakhir, lalu isi datanya.
//
// img   → path foto dari folder foto/  contoh: "foto/basreng-original.jpg"
// badge → label kecil di pojok foto    contoh: "Best Seller" / "Baru" / "Favorit"
// name  → nama produk
// desc  → deskripsi singkat
// price → harga tampil
// unit  → satuan harga
// btn   → teks tombol order

const products = [
  {
    img  : "foto/basreng-stik-original.jpg",   // ← ganti sesuai nama file foto kamu
    badge: "Best Seller",
    name : "Basreng Stik Original",
    desc : "Basreng gurih renyah cocok jadi cemilan makan.",
    price: "Mulai Rp 12.000",
    unit : "per pack",
    btn  : "Order 🛒"
  },
  {
    img  : "foto/basreng-stik-pedas.jpg",
    badge: "Favorit",
    name : "Basreng Stik Pedas",
    desc : "Gurihnya basreng berpadu rasa pedas!",
    price: "Mulai Rp 12.000",
    unit : "per pack",
    btn  : "Order 🛒"
  },
  {
    img  : "foto/basreng-bulat-original.jpg",
    badge: "Best Seller",
    name : "Basreng Bulat Original",
    desc : "Basreng versi bentuk bulat yang sama gurihnya",
    price: "Mulai Rp 12.000",
    unit : "per pack",
    btn  : "Order 🛒"
  },
  {
    img  : "foto/basreng-bulat-pedas.jpg",
    badge: "Best Seller",
    name : "Basreng Bulat Pedas",
    desc : "Basreng Bulat dengan rasa yang pedas dan gurih cocok teman makan.",
    price: "Mulai Rp 12.000",
    unit : "per pack",
    btn  : "Order 🛒"
  },
  {
    img  : "foto/dimsum.jpg",
    badge: "Favorit",
    name : "Dimsum Goreng",
    desc : "Dimsum goreng homemade — luar krispy, dalam juicy. Wajib coba!",
    price: "Mulai Rp 22.000",
    unit : "per porsi",
    btn  : "Order 🛒"
  },
  {
    img  : "foto/hampers.png",
    badge: "Hampers",
    name : "Hampers Cemilan",
    desc : "Paket hampers cantik berisi berbagai cemilan. Cocok untuk hadiah & oleh-oleh.",
    price: "Custom Harga",
    unit : "sesuai isi",
    btn  : "Tanya WA 💬"
  }

  // ── CONTOH TAMBAH PRODUK BARU ──
  // Hapus tanda // di bawah untuk aktifkan:
  //
  // ,{
  //   img  : "foto/nama-foto-baru.jpg",
  //   badge: "Baru",
  //   name : "Nama Produk Baru",
  //   desc : "Deskripsi produk baru di sini.",
  //   price: "Rp 10.000",
  //   unit : "per pack",
  //   btn  : "Order 🛒"
  // }
];


// ── DATA VARIAN RASA ────────────────────────────────────────
const variants = [
  "Original (Non Pedas)",
  "🌶️ Pedas",
  "🧀 Keju"
];


// ── DATA LANGKAH ORDER ──────────────────────────────────────
const steps = [
  { icon: "💬", title: "Chat WA",             desc: "Klik tombol WA dan langsung chat admin kami yang responsif." },
  { icon: "📋", title: "Pilih Produk",         desc: "Sebutkan produk, jumlah, dan level pedas yang kamu mau." },
  { icon: "💳", title: "Konfirmasi & Bayar",   desc: "Transfer / COD sesuai kesepakatan, lalu konfirmasi ke admin." },
  { icon: "🛵", title: "Dikirim / Ambil",      desc: "Produk dikirim atau bisa langsung ambil di outlet kami." }
];


// ── RENDER PRODUK ───────────────────────────────────────────
function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = products.map(function(p) {
    return `
      <div class="product-card fade-in">

        <!-- Area foto -->
        <div class="card-img-wrap">
          <img
            src="${p.img}"
            alt="${p.name}"
            loading="lazy"
            onerror="
              this.style.display='none';
              this.nextElementSibling.style.display='flex';
            "
          />
          <!-- Fallback emoji kalau foto gagal/belum ada -->
          <div class="card-img-fallback" style="display:none;">🥣</div>
          <div class="card-badge">${p.badge}</div>
        </div>

        <!-- Isi kartu -->
        <div class="card-body">
          <div class="card-name">${p.name}</div>
          <div class="card-desc">${p.desc}</div>
          <div class="card-footer">
            <div class="card-price">
              ${p.price}
              <small>${p.unit}</small>
            </div>
            <a class="btn-order" href="${LINK_WA}" target="_blank" rel="noopener">
              ${p.btn}
            </a>
          </div>
        </div>

      </div>
    `;
  }).join("");
}


// ── RENDER VARIAN ───────────────────────────────────────────
function renderVariants() {
  const grid = document.getElementById("variants-grid");
  if (!grid) return;
  grid.innerHTML = variants.map(function(v) {
    return `<div class="variant-chip fade-in">${v}</div>`;
  }).join("");
}


// ── RENDER LANGKAH ORDER ────────────────────────────────────
function renderSteps() {
  const grid = document.getElementById("steps-grid");
  if (!grid) return;
  grid.innerHTML = steps.map(function(s, i) {
    return `
      <div class="step fade-in">
        <div class="step-num">${i + 1}</div>
        <div class="step-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `;
  }).join("");
}


// ── ANIMASI SCROLL ──────────────────────────────────────────
function initScrollAnimation() {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-in").forEach(function(el) {
    observer.observe(el);
  });
}


// ── PASANG LINK WA KE SEMUA TOMBOL WA ──────────────────────
function setupWALinks() {
  var ids = ["btn-hero-wa", "btn-footer-wa"];
  ids.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) {
      el.href = LINK_WA;
      el.target = "_blank";
      el.rel = "noopener";
    }
  });
}


// ── SCROLL HINT (klik panah → scroll ke produk) ─────────────
function setupScrollHint() {
  var hint = document.getElementById("scroll-hint");
  var target = document.getElementById("produk");
  if (hint && target) {
    hint.addEventListener("click", function() {
      target.scrollIntoView({ behavior: "smooth" });
    });
  }
}


// ── INIT — jalankan semua saat halaman siap ─────────────────
document.addEventListener("DOMContentLoaded", function() {
  renderProducts();
  renderVariants();
  renderSteps();
  setupWALinks();
  setupScrollHint();

  // Tunggu sebentar biar elemen sudah masuk DOM, baru observe
  setTimeout(initScrollAnimation, 150);
});
