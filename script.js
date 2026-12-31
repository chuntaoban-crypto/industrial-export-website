(function(){
  const cfg = window.SITE_CONFIG || {};
  const company = cfg.companyName || "YOUR COMPANY";
  document.querySelectorAll(".brand-copy strong").forEach(el => el.textContent = company);
  document.querySelectorAll(".footer-bottom").forEach(el => { el.innerHTML = el.innerHTML.replace("YOUR COMPANY", company); });
  document.querySelectorAll('[data-config="email"]').forEach(el => el.textContent = cfg.email || "Add your business email");
  document.querySelectorAll('[data-config="whatsappDisplay"]').forEach(el => el.textContent = cfg.whatsappDisplay || "Add your WhatsApp number");
  document.getElementById("year").textContent = new Date().getFullYear();

  const wa = document.getElementById("whatsappButton");
  if (cfg.whatsappNumber) {
    wa.href = "https://wa.me/" + cfg.whatsappNumber;
    wa.style.display = "grid";
  } else {
    wa.style.display = "none";
  }

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  document.querySelectorAll("[data-product]").forEach(link => link.addEventListener("click", () => {
    const select = document.querySelector('select[name="product"]');
    if (select) select.value = link.dataset.product;
  }));

  const form = document.getElementById("inquiryForm");
  const feedback = document.getElementById("formFeedback");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const endpoint = cfg.formspreeEndpoint;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!endpoint) {
      const subject = encodeURIComponent("Website enquiry: " + data.product);
      const body = encodeURIComponent(
        "Name: " + data.name + "\nCompany: " + data.company + "\nEmail: " + data.email +
        "\nCountry: " + data.country + "\nProduct: " + data.product + "\nQuantity: " + data.quantity +
        "\nWhatsApp: " + data.phone + "\n\nMessage:\n" + data.message
      );
      if (cfg.email && !cfg.email.includes("yourcompany.com")) {
        window.location.href = "mailto:" + cfg.email + "?subject=" + subject + "&body=" + body;
        feedback.textContent = "Your email application should open with the enquiry details. If it does not, email us directly.";
      } else {
        feedback.textContent = "The enquiry form is not connected yet. Please configure your email or Formspree endpoint in config.js before publishing.";
      }
      return;
    }
    const button = form.querySelector("button[type=submit]");
    button.disabled = true; button.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {"Accept":"application/json","Content-Type":"application/json"},
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      feedback.textContent = "Thank you. Your enquiry has been submitted successfully.";
      feedback.style.color = "#18834f";
    } catch (error) {
      feedback.textContent = "Sorry, your enquiry could not be sent. Please contact us by email or WhatsApp.";
      feedback.style.color = "#a33";
    } finally {
      button.disabled = false; button.innerHTML = 'Send Enquiry <span>→</span>';
    }
  });
})();
