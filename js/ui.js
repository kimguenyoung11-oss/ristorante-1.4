
document.addEventListener("DOMContentLoaded", () => {
  const D = window.SITE_DATA || {};
  const header = document.querySelector("#app-header");
  const footer = document.querySelector("#app-footer");

  if (header) header.innerHTML = `
    <div class="container">
      <a class="brand" href="index.html"><span class="logo">한</span>${D.brand || "Takeout"}</a>
      <nav>
        <a href="menu.html">Menù</a>
        <a href="hours.html">Orari</a>
        <a href="contact.html">Contatti</a>
        <a class="btn primary" target="_blank" href="https://wa.me/${D.whatsapp}">WhatsApp</a>
        <a class="btn primary cart" href="checkout.html">Carrello <span class="badge" data-cart-count>0</span></a>
      </nav>
    </div>`;

  if (footer) {
    footer.innerHTML = `
      <div class="container footer-grid">
        <div><div class="brandline"><span class="logo">한</span>${D.brand || "Takeout"}</div>
        <p>Cucina coreana autentica, solo asporto.</p></div>
        <div><h4>Contatti</h4>
        <p>📍 ${D.address}<br/>📞 ${D.phone_display}<br/>✉️ <a href="mailto:info@tuodominio.it">info@tuodominio.it</a></p></div>
        <div><h4>Info</h4>
        <p><a href="menu.html">Menù</a> • <a href="checkout.html">Carrello</a><br/>© <span id="year"></span> Tutti i diritti riservati.</p></div>
      </div>`;
    const y = footer.querySelector("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  // Mobile CTA
  if (window.matchMedia("(max-width: 720px)").matches) {
    const bar = document.createElement("div");
    bar.className = "mobile-cta";
    bar.innerHTML = `
      <a class="btn primary" href="https://wa.me/${D.whatsapp}" target="_blank">WhatsApp</a>
      <a class="btn ghost" href="checkout.html">Carrello <span class="badge" data-cart-count>0</span></a>
    `;
    document.body.appendChild(bar);
    
  }
});
