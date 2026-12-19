/* =========================================================================
   FIRZA HUB — GLOBAL CONFIG & SHARED HELPERS
   Cukup edit file ini untuk mengganti link sosmed, donasi, dan komunitas.
   ========================================================================= */

window.SITE_CONFIG = {
  title: "FIRZA HUB",
  logoFile: "logo.png",
  clickSoundFile: "click_fix.mp3",
  catDeathSoundFile: "kucing_mati.mp3",
  catCloseImageFile: "close-cat.png",
  archiveComingSoonImage: "coming-soon-archive.jpg",
  creationsComingSoonImage: "coming-soon-creations.jpg",

  // 1. Link Sosmed Header (2x2 Icon Grid)
  socialLinks: {
    instagram: "https://www.instagram.com/firza.ozft?hvrq=NWlnMThobzAyNHBs",
    youtube: "https://www.youtube.com/@FirzaOZFT",
    tiktok: "https://tiktok.com/@firzaozft",
    facebook: "https://www.facebook.com/share/1LjBmpjxDX/"
  },

  // 2. Link Donasi (Ganti placeholder dengan URL asli sebelum live)
  donateLinks: {
    saweria: "PASTE_LINK_SAWERIA_HERE",
    international: "PASTE_LINK_KOFI_OR_PAYPAL_HERE"
  },

  // 3. Link Tab Komunitas (Pastikan handle IG broadcast: @ferzaozft atau @firza.ozft)
  communityLinks: {
    instagramBroadcast: "PASTE_LINK_IG_BROADCAST_HERE",
    whatsappChannel: "PASTE_LINK_WA_CHANNEL_HERE"
  }
};

// Wadah global yang otomatis diisi oleh file-file di folder projects/
window.ADDONS = window.ADDONS || [];
window.ADDON_L10N = window.ADDON_L10N || {};

// Helper inline badge kode & command siap salin (dipakai oleh semua file projects/*.js)
function c(str) {
  return '<code class="tech-code">' + str + '</code>';
}

function cmdCopy(str) {
  const safeStr = String(str).replace(/'/g, "\\'");
  return '<code onclick="playMcClick(); copyCommand(\'' + safeStr + '\');" title="Click to copy" class="font-code bg-[#1D1D21] border border-zinc-700 text-[#F6BE16] text-xs px-2 py-0.5 rounded cursor-pointer hover:border-[#F6BE16] transition">' + str + '</code>';
}
