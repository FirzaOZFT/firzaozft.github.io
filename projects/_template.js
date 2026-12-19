/* =========================================================================
   TEMPLATE PROYEK BARU — FIRZA HUB
   Cara pakai:
   1. Duplikat file ini → rename misalnya projects/nama-addon.js
   2. Hapus bagian opsional yang tidak dipakai
   3. Tambahkan 1 baris di index.html:
      <script src="projects/nama-addon.js?v=1.0.0"></script>
   ========================================================================= */

(function () {
  const PROJECT_ID = "id-unik-huruf-kecil";

  // -----------------------------------------------------------------------
  // A. DATA KARTU & INFO PROYEK (wajib)
  // -----------------------------------------------------------------------
  window.ADDONS.push({
    id: PROJECT_ID,
    cardTitle: "NAMA PROYEK DI KARTU",
    detailTitle: "[ADD-ON] NAMA PROYEK DI HALAMAN DETAIL",
    image: "nama-thumbnail.jpg",       // Target JPG 1280x720, maks. 200 KB
    category: "ADD-ON",                // Pilihan: "ADD-ON" | "MAP" | "SKIN"
    isMyCreation: true,                // true = MY CREATIONS | false = REVIEW ARCHIVE

    // Jika diisi URL, kartu langsung redirect ke link luar (abaikan bagian B di bawah)
    externalUrl: "",

    // Info halaman detail internal
    creator: "FirzaOZFT",
    mcVersion: "Bedrock 1.26.70 / 1.21+",
    latestRelease: "v1.0.0",
    fileFormat: ".mcaddon (BP + RP)",
    directUrls: [
      "PASTE_LINK_DOWNLOAD_TERBARU_HERE"
    ],
    curseforgeUrl: "",                 // Kosongkan "" jika masih SOON
    mcpedlUrl: "",                     // Kosongkan "" jika masih SOON

    // Media khusus (opsional — hapus baris yang tidak dipakai)
    experimentalImage: "",             // Contoh: "namafile1" (tanpa ekstensi)
    aboutImage: "",
    settingsImage: "",
    youtubeEmbedUrl: "",               // Contoh: "https://www.youtube.com/embed/VIDEO_ID"

    // Galeri (pilih salah satu pola: flat ATAU per versi)
    galleryNewestFirst: [
      // "ss1", "ss2"
    ],
    // galleryOldestFirst: [],
    // galleryByVersion: {
    //   "v1.0.1": ["ss13", "ss14"],
    //   "v1.0.0": ["ss6", "ss7"]
    // },
    // galleryDefaultVersion: "v1.0.1",
    // mysteryFallbackIds: []          // Contoh: ["mydaddih6"] untuk siluet CLASSIFIED
  });

  // -----------------------------------------------------------------------
  // B. TEKS DESKRIPSI MULTI-BAHASA (hapus jika pakai externalUrl)
  //    Bahasa selain "en" & "id" otomatis fallback ke "en".
  // -----------------------------------------------------------------------
  window.ADDON_L10N[PROJECT_ID] = {
    en: {
      subtitle: "Short tagline shown under the project title.",
      dlLabels: ["Download v1.0.0 (MediaFire)"],
      about: [
        "Intro paragraph 1.",
        "Intro paragraph 2."
      ],
      expWarning: "IMPORTANT: Turn ON " + c("Beta APIs") + " under World Settings &gt; Experiments.",

      // Opsional: jika punya tab pemisah versi (seperti v1.0.1 vs v1.0.0), isi versionTabs:
      // versionTabs: [
      //   {
      //     id: "v1.0.1",
      //     label: "v1.0.1 (Latest)",
      //     intro: { media: "file13", preferGif: true, paragraphs: ["Intro v1.0.1"] },
      //     warning: { title: "WARNING", media: "file14", text: "Warning text..." },
      //     features: [
      //       { title: "1. Feature Name", blocks: [{ media: "file15", preferGif: true, paragraphs: ["..."] }] }
      //     ],
      //     knownIssues: ["Issue 1"]
      //   }
      // ],

      // Jika tidak pakai versionTabs, pakai features biasa:
      features: [
        {
          title: "1. Main Feature",
          blocks: [
            {
              media: "namafile2",
              preferGif: true,         // true = cari .gif dulu | false = cari .jpg dulu
              paragraphs: ["Description paragraph."]
            }
          ]
        }
      ],

      installSteps: [
        "Download the " + c(".mcaddon") + " file above.",
        "Import into Minecraft Bedrock and enable " + c("Beta APIs") + "."
      ],

      changelog: [
        {
          versionTag: "v1.0.0",        // Opsional untuk filter versi changelog
          version: "[1.0.0] - Initial Release",
          groups: [
            {
              label: "Added",
              badgeClass: "bg-emerald-950 text-emerald-300 border-emerald-600",
              items: ["Initial release."]
            }
          ]
        }
      ],

      // Opsional: hapus jika tidak perlu kotak Classified Roadmap
      // spoilerTitle: "CLASSIFIED ROADMAP (v1.0.1 – v1.0.5)",
      // spoilerIntro: "Upcoming features preview:",
      // spoilers: [{ badge: "⚠️ Upcoming", text: "Spoiler text..." }],

      credits: [
        "Created by Firza OZFT (Official Hub: https://firzaozft.github.io/#home)."
      ]
    },

    id: {
      subtitle: "Tagline singkat di bawah judul proyek.",
      dlLabels: ["Download v1.0.0 (MediaFire)"],
      about: [
        "Paragraf pengantar 1.",
        "Paragraf pengantar 2."
      ],
      expWarning: "PENTING: Aktifkan " + c("Beta APIs") + " di bawah World Settings &gt; Experiments.",
      features: [
        {
          title: "1. Fitur Utama",
          blocks: [
            {
              media: "namafile2",
              preferGif: true,
              paragraphs: ["Deskripsi fitur."]
            }
          ]
        }
      ],
      installSteps: [
        "Unduh file " + c(".mcaddon") + " di atas.",
        "Impor ke Minecraft Bedrock dan aktifkan " + c("Beta APIs") + "."
      ],
      changelog: [
        {
          versionTag: "v1.0.0",
          version: "[1.0.0] - Rilis Perdana",
          groups: [
            {
              label: "Baru",
              badgeClass: "bg-emerald-950 text-emerald-300 border-emerald-600",
              items: ["Rilis perdana."]
            }
          ]
        }
      ],
      credits: [
        "Dibuat oleh Firza OZFT (Hub Resmi: https://firzaozft.github.io/#home)."
      ]
    }
  };
})();
