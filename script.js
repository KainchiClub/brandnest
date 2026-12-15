
document.addEventListener("DOMContentLoaded", () => {
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll(".nav-link");
  const navigation = document.getElementById("navigation");
  const menuToggle = document.getElementById("menuToggle");

  // Three-page navigation using URL hashes
  function showPage() {
    let pageName = window.location.hash.replace("#", "") || "home";

    if (!document.getElementById(pageName) ||
        !document.getElementById(pageName).classList.contains("page")) {
      pageName = "home";
    }

    pages.forEach(page => {
      page.classList.toggle("active", page.id === pageName);
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${pageName}`
      );
    });

    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.addEventListener("hashchange", showPage);

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Current year
  document.getElementById("year").textContent = new Date().getFullYear();

  // WhatsApp QR code
  const whatsappURL = "https://wa.me/918863075356";
  const qrImage = document.getElementById("contactQR");

  qrImage.src =
    "https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=" +
    encodeURIComponent(whatsappURL);

  // Download digital contact card (.vcf)
  const downloadButton = document.getElementById("downloadVCard");

  downloadButton.addEventListener("click", () => {
    const contactCard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:BrandNest Digital Marketing Company",
      "ORG:BrandNest",
      "TEL;TYPE=CELL:+918863075356",
      "TEL;TYPE=WORK:+917567032412",
      "EMAIL:hello@brandnest.com",
      "URL:https://www.brandnest.com",
      "ADR;TYPE=WORK:;;Purnea;Bihar;;India",
      "NOTE:Founders - Samrat Shubham and Amrit Raj",
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([contactCard], {
      type: "text/vcard;charset=utf-8"
    });

    const fileURL = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");

    downloadLink.href = fileURL;
    downloadLink.download = "BrandNest-Contact.vcf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(fileURL);
  });

  // Open the correct page on first load
  showPage();
});
