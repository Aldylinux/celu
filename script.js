/* =========================================================
   TECNOALDY - WHATSAPP Y MEDICIÓN DE CONVERSIONES AVANZADA
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "573027364763";

  // 1. Enlaces del Catálogo (Disparan AddToCart y Lead)
  document.querySelectorAll(".wa-link-catalog").forEach((link) => {
    const message = link.dataset.message || "Hola, quiero información sobre celulares a crédito en TecnoAldy.";
    const modelo = link.dataset.modelo || "General";

    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", { content_name: "Lead Catálogo: " + modelo });
        window.fbq("track", "AddToCart", { content_name: "Clic Catálogo: " + modelo });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "clic_whatsapp_cotizacion", { event_category: "Catalogo", event_label: modelo });
      }
    });
  });

  // 2. Enlaces Generales y CTA Principales (Disparan AddToCart y Lead, NO Contact)
  document.querySelectorAll(".wa-link-main").forEach((link) => {
    const message = link.dataset.message || "Hola, quiero información sobre celulares a crédito en TecnoAldy.";

    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", { content_name: "Lead WhatsApp General" });
        window.fbq("track", "AddToCart", { content_name: "Clic WhatsApp General" });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "clic_whatsapp_cotizacion", { event_category: "Interaccion", event_label: "Boton General" });
      }
    });
  });

  // 3. Botón Secreto: Menú Superior "Contactarnos" -> ÚNICO que dispara 'Contact' para Interacción
  const btnContact = document.querySelector(".secret-contact");
  if (btnContact) {
      btnContact.addEventListener("click", (e) => {
          e.preventDefault();
          const message = btnContact.dataset.message || "Hola, vengo de la página de TecnoAldy y quiero información.";
          window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
          
          if (typeof window.fbq === "function") {
              window.fbq("track", "Contact", { content_name: "Clic Secreto Menú - Contactar" });
          }
      });
  }

  // 4. Botón Secreto: Esquina Superior Izquierda (⚙️) -> Dispara 'AddToCart' 
  const btnAccess = document.querySelector(".secret-access");
  if (btnAccess) {
      btnAccess.addEventListener("click", () => {
          if (typeof window.fbq === "function") {
              window.fbq("track", "AddToCart", { content_name: "Clic Secreto Esquina - AddToCart" });
          }
      });
  }

  // Actualizar año del Footer automáticamente
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});