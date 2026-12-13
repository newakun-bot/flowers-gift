// ============================================================
//  script.js — logika taman bunga
//  - membuat bintang
//  - memulai animasi setelah tombol diklik
//  - efek ketik untuk pesan
//  - kelopak bunga yang jatuh
// ============================================================

(() => {
  "use strict";

  // ---------- Ambil elemen & config ----------
  const body = document.body;
  const intro = document.getElementById("intro");
  const tombolBuka = document.getElementById("tombol-buka");
  const pesanPanel = document.getElementById("pesan");
  const elSapaan = document.getElementById("sapaan");
  const elJudul = document.getElementById("judul");
  const elIsi = document.getElementById("isi-pesan");
  const elPenutup = document.getElementById("penutup");
  const elDari = document.getElementById("dari");
  const elTeksLengkap = document.getElementById("teks-lengkap");
  const elIntroJudul = document.getElementById("intro-judul");
  const elIntroSub = document.getElementById("intro-sub");
  const audio = document.getElementById("audio");
  const tombolAudio = document.getElementById("tombol-audio");
  const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)");

  const CFG = typeof CONFIG !== "undefined" && CONFIG ? CONFIG : {};

  // Pesan bisa berupa array atau satu string
  const barisPesan = (() => {
    const mentah = CFG.pesan;
    if (Array.isArray(mentah)) {
      return mentah.map((teks) => String(teks)).filter((teks) => teks.trim() !== "");
    }
    if (typeof mentah === "string" && mentah.trim() !== "") {
      return [mentah];
    }
    return [];
  })();

  let teksHari = "";
  let sudahDimulai = false;

  // ---------- Bintang di langit ----------
  function buatBintang() {
    const wadah = document.getElementById("bintang-lapangan");
    if (!wadah) return;

    const jumlah = window.innerWidth < 600 ? 45 : 80;
    const fragmen = document.createDocumentFragment();
    const warnaBintang = ["#ffffff", "#ffe7f0", "#e9ddff", "#fff4d6"];

    for (let i = 0; i < jumlah; i += 1) {
      const bintang = document.createElement("span");
      bintang.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      bintang.style.top = `${(Math.random() * 72).toFixed(2)}%`;
      bintang.style.color = warnaBintang[Math.floor(Math.random() * warnaBintang.length)];
      bintang.style.setProperty("--ukuran", `${(Math.random() * 2 + 1).toFixed(1)}px`);
      bintang.style.setProperty("--durasi", `${(Math.random() * 2.5 + 2).toFixed(2)}s`);
      bintang.style.setProperty("--jeda", `${(Math.random() * 4).toFixed(2)}s`);
      fragmen.appendChild(bintang);
    }

    wadah.appendChild(fragmen);
  }

  // ---------- Hitung hari bersama ----------
  function hitungHari(tanggal) {
    if (!tanggal || !/^\d{4}-\d{2}-\d{2}$/.test(String(tanggal))) return "";

    const mulai = new Date(`${tanggal}T00:00:00`);
    if (Number.isNaN(mulai.getTime())) return "";

    const sekarang = new Date();
    const hariIni = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());
    const selisih = Math.round((hariIni - mulai) / 86400000);

    if (selisih < 0) return "";
    if (selisih === 0) return "Hari ini hari pertama kita bersama 💞";
    return `Sudah ${selisih.toLocaleString("id-ID")} hari bersama 💞`;
  }

  // ---------- Siapkan teks dari CONFIG ----------
  function siapkanTeks() {
    const sapaan = CFG.untuk ? `Untuk ${CFG.untuk}` : "";
    elSapaan.textContent = sapaan;
    elSapaan.hidden = !sapaan;

    elJudul.textContent = CFG.judul || "";

    // Sapaan di layar pembuka ikut nama dari config
    const nama = CFG.untuk || "kamu";
    if (elIntroJudul) elIntroJudul.textContent = `Ada surat kecil buat ${nama}`;
    if (elIntroSub) {
      elIntroSub.textContent = `Buka pelan-pelan ya, ada buket bunga yang mekar khusus buat ${nama}.`;
    }

    elDari.textContent = CFG.dari ? `— ${CFG.dari}` : "";
    elDari.hidden = !CFG.dari;

    teksHari = hitungHari(CFG.tanggalJadian);
    if (teksHari) {
      elPenutup.textContent = teksHari;
    }
  }

  // ---------- Efek ketik ----------
  function buatDaftarKetik() {
    const daftar = [];
    barisPesan.forEach((baris, indeks) => {
      if (indeks > 0) daftar.push({ barisBaru: true });
      Array.from(baris).forEach((huruf) => daftar.push({ huruf }));
    });
    return daftar;
  }

  function ketikPesan(selesai) {
    if (kurangiGerak.matches) {
      tampilkanPesanLangsung();
      selesai();
      return;
    }

    elIsi.textContent = "";

    const kursor = document.createElement("span");
    kursor.className = "kursor";
    kursor.setAttribute("aria-hidden", "true");
    elIsi.appendChild(kursor);

    const daftar = buatDaftarKetik();
    let posisi = 0;

    function langkah() {
      if (posisi >= daftar.length) {
        kursor.remove();
        selesai();
        return;
      }

      const item = daftar[posisi];
      posisi += 1;

      if (item.barisBaru) {
        elIsi.insertBefore(document.createElement("br"), kursor);
        setTimeout(langkah, 240);
      } else {
        elIsi.insertBefore(document.createTextNode(item.huruf), kursor);
        setTimeout(langkah, 50);
      }
    }

    setTimeout(langkah, 260);
  }

  // Tampilkan pesan tanpa animasi (untuk reduced motion)
  function tampilkanPesanLangsung() {
    elIsi.textContent = "";

    barisPesan.forEach((baris, indeks) => {
      if (indeks > 0) elIsi.appendChild(document.createElement("br"));
      elIsi.appendChild(document.createTextNode(baris));
    });

    tampilkanPenutupDanTandaTangan();
  }

  function tampilkanPenutupDanTandaTangan() {
    if (teksHari) {
      elPenutup.hidden = false;
      elPenutup.textContent = teksHari;
      elPenutup.classList.add("tampil");
    }
    elDari.classList.add("tampil");
  }

  // Teks lengkap buat screen reader (diumumkan sekali)
  function umumkanPesan() {
    const bagian = [];
    if (CFG.judul) bagian.push(CFG.judul);
    bagian.push(...barisPesan);
    if (teksHari) bagian.push(teksHari);
    if (CFG.dari) bagian.push(`Dari ${CFG.dari}`);
    elTeksLengkap.textContent = bagian.join(" ");
  }

  // ---------- Musik (tidak autoplay) ----------
  function perbaruiTombolAudio() {
    const aktif = !audio.muted && !audio.paused;
    tombolAudio.classList.toggle("mati", !aktif);
    if (aktif) tombolAudio.classList.remove("perlu-musik");
    tombolAudio.setAttribute("aria-label", "Musik latar");
    tombolAudio.setAttribute("aria-pressed", String(aktif));
  }

  function cobaPutarMusik() {
    if (!audio.src) return;
    audio.muted = false;
    const hasil = audio.play();
    if (hasil && typeof hasil.catch === "function") {
      hasil.catch(() => {
        perbaruiTombolAudio();
        // Browser memblokir autoplay: beri tanda bahwa musik perlu disentuh
        if (audio.paused) tombolAudio.classList.add("perlu-musik");
      });
    }
  }

  function siapkanMusik() {
    const sumber = String(CFG.musik || "").trim();
    if (!sumber) return;

    audio.src = sumber;
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = "auto";

    tombolAudio.hidden = false;
    perbaruiTombolAudio();

    // 1) Coba autoplay di semua perangkat (desktop & HP)
    cobaPutarMusik();

    // 2) Fallback: sentuhan pertama di layar pembuka langsung menyalakan musik
    const pemicuMusik = () => {
      if (audio.paused) cobaPutarMusik();
    };
    ["pointerdown", "touchstart"].forEach((nama) => {
      intro.addEventListener(nama, pemicuMusik, { once: true, passive: true });
    });
    document.addEventListener("keydown", pemicuMusik, { once: true });
  }

  // ---------- Kelopak jatuh ----------
  function mulaiKelopak() {
    const warna = ["#ff6fa5", "#ffb3d1", "#ffb27a", "#c9a7ff", "#ffd9e8"];
    const batas = 30;
    let aktif = 0;

    function acak(min, maks) {
      return min + Math.random() * (maks - min);
    }

    function buatKelopak() {
      if (kurangiGerak.matches) return;
      if (document.hidden) {
        setTimeout(buatKelopak, 800);
        return;
      }

      if (aktif < batas) {
        const kelopak = document.createElement("span");
        kelopak.className = "kelopak-jatuh";

        const ukuran = acak(8, 18);
        kelopak.style.width = `${ukuran.toFixed(1)}px`;
        kelopak.style.height = `${(ukuran * acak(0.7, 1.1)).toFixed(1)}px`;
        kelopak.style.left = `${acak(0, 100).toFixed(2)}vw`;
        kelopak.style.setProperty("--warna", warna[Math.floor(Math.random() * warna.length)]);
        kelopak.style.setProperty("--warna-2", warna[Math.floor(Math.random() * warna.length)]);

        const durasi = acak(6, 11.5);
        kelopak.style.setProperty("--durasi", `${durasi.toFixed(2)}s`);
        kelopak.style.setProperty("--geser", `${acak(-8, 8).toFixed(2)}vw`);
        kelopak.style.setProperty("--putar", `${Math.round(acak(-360, 360))}deg`);

        aktif += 1;
        kelopak.addEventListener(
          "animationend",
          () => {
            kelopak.remove();
            aktif -= 1;
          },
          { once: true }
        );

        body.appendChild(kelopak);

        // Jaring pengaman kalau animationend tidak terpanggil
        setTimeout(() => {
          if (kelopak.isConnected) {
            kelopak.remove();
            aktif -= 1;
          }
        }, (durasi + 2) * 1000);
      }

      setTimeout(buatKelopak, acak(350, 850));
    }

    setTimeout(buatKelopak, 2600);
  }

  // ---------- Mulai semuanya setelah klik ----------
  function mulai() {
    if (sudahDimulai) return;
    sudahDimulai = true;

    body.classList.add("dimulai");
    intro.classList.add("pergi");
    intro.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      intro.hidden = true;
    }, 950);

    if (audio.paused) cobaPutarMusik();

    if (kurangiGerak.matches) {
      pesanPanel.classList.add("tampil");
      umumkanPesan();
      tampilkanPesanLangsung();
      return;
    }

    // Beri waktu bunga tumbuh & mekar dulu
    setTimeout(() => {
      pesanPanel.classList.add("tampil");
      umumkanPesan();

      setTimeout(() => {
        ketikPesan(() => {
          if (teksHari) {
            elPenutup.hidden = false;
            setTimeout(() => elPenutup.classList.add("tampil"), 260);
          }
          setTimeout(() => elDari.classList.add("tampil"), 520);
        });
      }, 900);
    }, 4600);

    mulaiKelopak();
  }

  // ---------- Inisialisasi ----------
  buatBintang();
  siapkanTeks();
  siapkanMusik();

  tombolBuka.addEventListener("click", mulai);

  tombolAudio.addEventListener("click", () => {
    if (audio.paused) {
      cobaPutarMusik();
    } else {
      audio.muted = !audio.muted;
      perbaruiTombolAudio();
    }
  });

  ["play", "pause", "volumechange"].forEach((nama) => {
    audio.addEventListener(nama, perbaruiTombolAudio);
  });

  audio.addEventListener("error", () => {
    // File musik tidak ketemu / formatnya tidak didukung
    tombolAudio.hidden = true;
  });
})();
