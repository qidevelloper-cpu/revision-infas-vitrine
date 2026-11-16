/* =====================================================================
   RÉGLAGES DU SITE RÉVISION INFAS
   ---------------------------------------------------------------------
   Modifie seulement le texte entre les guillemets " ", puis enregistre.
   Laisse une valeur vide ("") pour masquer le bouton correspondant.
   ===================================================================== */

var REGLAGES = {

  /* ---------- WhatsApp ---------- */

  // Ton numéro WhatsApp, avec l'indicatif 225, sans + ni espaces (ex. "2250701020304").
  // S'il est rempli, le bouton « Écrire à l'administrateur » ouvre directement
  // la conversation avec le message ci-dessous. S'il est vide, le lien QR est utilisé.
  numeroWhatsApp: "0788481314",

  // Message déjà écrit quand un étudiant te contacte avec ton numéro.
  messageWhatsApp: "Bonjour, j'ai une question sur l'appli Révision INFAS.",

  // Ton lien de contact WhatsApp (QR), utilisé si le numéro est vide.
  lienWhatsAppAdmin: "https://wa.me/qr/XYT6WXIPPR3CH1",

  // Le groupe WhatsApp des étudiants.
  groupeWhatsApp: "https://chat.whatsapp.com/GDBuBC3ZxASHbtnnbxlbpd",

  // La chaîne WhatsApp de Révision INFAS.
  chaineWhatsApp: "https://whatsapp.com/channel/0029Vb8lbJ5KwqSaEG6NVm0C",

  /* ---------- Appli ---------- */

  // L'adresse de l'appli : tous les boutons « Ouvrir Révision INFAS » y mènent.
  adresseAppli: "https://qidevelloper-cpu.github.io/daniel-noufe-revision-infas/",

  /* ---------- Examen ---------- */

  // Nom et date de l'examen pour le compte à rebours (date au format AAAA-MM-JJ).
  nomExamen: "D.E 2026",
  dateExamen: "2026-12-12",

  /* ---------- Partage ---------- */

  // Message envoyé avec le bouton « Partager à ma promo » (le lien du site est ajouté à la fin).
  messagePartage: "Je révise mon D.E avec Révision INFAS 🩺 : des milliers de questions corrigées et expliquées, des résumés, des flashcards et un programme de révision. Gratuit pour commencer 👉 ",

  /* ---------- Statistiques ---------- */

  // Jeton Cloudflare Web Analytics. Inutile sur Cloudflare Pages
  // (il suffit d'activer Web Analytics dans le tableau de bord Cloudflare).
  jetonStats: ""
};
