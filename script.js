/**
 * ============================================================================
 * BRAVO HANDLE — KONFIGURASI UTAMA WEBSITE
 * ============================================================================
 * Perbarui detail bisnis di bawah ini sebelum website dipublikasikan.
 * - whatsappNumber: gunakan format internasional tanpa "+", spasi, atau tanda baca
 *   (contoh: "6281234567890").
 * - instagramUrl: tautan profil Instagram lengkap.
 * - email: alamat email bisnis resmi.
 */
const SITE_CONFIG = {
  brandName: "Bravo Handle",
  whatsappNumber: "628XXXXXXXXXX", // Placeholder: ganti dengan nomor WhatsApp bisnis asli
  instagramUrl: "https://instagram.com/yourusername", // Placeholder: ganti dengan URL Instagram asli
  email: "hello@example.com", // Placeholder: ganti dengan email bisnis asli
};

/**
 * Data paket layanan bulanan (sumber kebenaran tunggal untuk kartu & tabel perbandingan).
 */
const PACKAGES_DATA = [
  {
    id: "bravo-start",
    name: "BRAVO START",
    displayName: "Bravo Start",
    price: "Rp300.000",
    period: "/ bulan",
    description: "Untuk UMKM yang baru memulai membangun kehadiran di media sosial.",
    popular: false,
    ctaText: "Choose Bravo Start",
    inclusions: [
      "6 desain feed",
      "6 caption & copywriting",
      "Basic hashtag research",
      "Monthly content planning",
      "6x content posting",
      "1 platform media sosial",
    ],
  },
  {
    id: "bravo-grow",
    name: "BRAVO GROW",
    displayName: "Bravo Grow",
    price: "Rp600.000",
    period: "/ bulan",
    description: "Untuk bisnis yang ingin meningkatkan konsistensi konten dan memperkuat identitas brand.",
    popular: true,
    badgeLabel: "Most Popular",
    ctaText: "Choose Bravo Grow",
    inclusions: [
      "8 desain feed",
      "4 Reels editing",
      "12 caption & copywriting",
      "4 desain Instagram Story",
      "Content & hashtag research",
      "Monthly content planning",
      "12x content posting",
      "1 platform media sosial",
    ],
  },
  {
    id: "bravo-pro",
    name: "BRAVO PRO",
    displayName: "Bravo Pro",
    price: "Rp900.000",
    period: "/ bulan",
    description: "Untuk UMKM yang membutuhkan pengelolaan media sosial lebih menyeluruh.",
    popular: false,
    ctaText: "Choose Bravo Pro",
    inclusions: [
      "8 desain feed",
      "8 Reels editing",
      "16 caption & copywriting",
      "8 desain Instagram Story",
      "Content research & strategy",
      "Monthly content planning",
      "16x content posting",
      "Monthly performance report",
      "Basic account optimization",
      "1 platform media sosial",
    ],
  },
];

const COMPARISON_ROWS = [
  { feature: "Harga Bulanan", start: "Rp300.000", grow: "Rp600.000", pro: "Rp900.000" },
  { feature: "Desain Feed", start: "6 desain", grow: "8 desain", pro: "8 desain" },
  { feature: "Reels Editing", start: "—", grow: "4 Reels", pro: "8 Reels" },
  { feature: "Caption & Copywriting", start: "6 caption", grow: "12 caption", pro: "16 caption" },
  { feature: "Desain Instagram Story", start: "—", grow: "4 desain", pro: "8 desain" },
  { feature: "Content & Hashtag Research", start: "Basic hashtag", grow: "Content & hashtag", pro: "Research & strategy" },
  { feature: "Monthly Content Planning", start: "Termasuk", grow: "Termasuk", pro: "Termasuk" },
  { feature: "Content Posting", start: "6x / bulan", grow: "12x / bulan", pro: "16x / bulan" },
  { feature: "Monthly Performance Report", start: "—", grow: "—", pro: "Termasuk" },
  { feature: "Basic Account Optimization", start: "—", grow: "—", pro: "Termasuk" },
  { feature: "Platform Media Sosial", start: "1 platform", grow: "1 platform", pro: "1 platform" },
];

/**
 * Data portfolio demo (placeholder). Ganti dengan proyek asli saat tersedia.
 */
const PORTFOLIO_ITEMS = [
  {
    id: "demo-1",
    title: "Konsep Feed Produk Kuliner Lokal",
    category: "Instagram Feed",
    image: "assets/portfolio/demo-feed-kuliner.svg",
    alt: "Demo konsep desain feed Instagram untuk UMKM kuliner lokal",
    description: "Contoh tata letak feed informatif untuk memperkenalkan menu dan promo UMKM.",
  },
  {
    id: "demo-2",
    title: "Konsep Visual Grid Media Sosial",
    category: "Social Media Design",
    image: "assets/portfolio/demo-social-design.svg",
    alt: "Demo konsep social media design dan konsistensi grid konten",
    description: "Contoh komposisi grid 3 kolom agar tampilan profil bisnis terlihat rapi dan konsisten.",
  },
  {
    id: "demo-3",
    title: "Konsep Story Promosi Interaktif",
    category: "Instagram Story",
    image: "assets/portfolio/demo-story-promo.svg",
    alt: "Demo konsep desain Instagram Story untuk promosi produk UMKM",
    description: "Contoh format Story vertikal dengan fokus pada ajakan interaksi audiens.",
  },
  {
    id: "demo-4",
    title: "Konsep Editing Video Reels Produk",
    category: "Reels Content",
    image: "assets/portfolio/demo-reels-produk.svg",
    alt: "Demo konsep editing video Reels menggunakan footage produk klien",
    description: "Contoh alur editing video singkat berbasis footage dari klien.",
  },
  {
    id: "demo-5",
    title: "Konsep Panduan Visual Brand UMKM",
    category: "Brand Visual",
    image: "assets/portfolio/demo-brand-visual.svg",
    alt: "Demo konsep panduan palet warna dan tipografi Brand Visual untuk UMKM",
    description: "Contoh penyelarasan palet warna dan tipografi untuk identitas visual di media sosial.",
  },
];

/**
 * Data FAQ sesuai PRD.
 */
const FAQ_ITEMS = [
  {
    question: "Apakah Bravo Handle hanya melayani UMKM?",
    answer:
      "Fokus utama Bravo Handle adalah UMKM. Calon klien dengan kebutuhan lain dapat menghubungi tim untuk konsultasi.",
  },
  {
    question: "Apakah harga paket berlaku setiap bulan?",
    answer: "Ya, harga yang ditampilkan merupakan harga per bulan.",
  },
  {
    question: "Apakah klien harus menyediakan foto dan video?",
    answer:
      "Ya. Materi foto dan video disediakan oleh klien. Editing Reels menggunakan footage yang diberikan klien.",
  },
  {
    question: "Apakah harga sudah termasuk biaya iklan?",
    answer: "Tidak. Biaya iklan atau Meta Ads tidak termasuk dalam paket.",
  },
  {
    question: "Apakah bisa request desain di luar paket?",
    answer:
      "Bisa. Permintaan tambahan dapat dikonsultasikan dan mungkin dikenakan biaya tambahan.",
  },
  {
    question: "Bagaimana proses memulai kerja sama?",
    answer:
      "Calon klien dapat menghubungi Bravo Handle melalui WhatsApp, menjelaskan kebutuhan bisnis, lalu mendiskusikan paket dan detail kerja sama.",
  },
  {
    question: "Apakah tersedia layanan custom package?",
    answer:
      "Calon klien dapat menghubungi Bravo Handle untuk mendiskusikan kebutuhan khusus.",
  },
];

/* ============================================================================
 * HELPER FUNCTIONS
 * ============================================================================ */

function isPlaceholderWhatsapp(number) {
  return !number || /x/i.test(number);
}

function buildWhatsAppUrl(message) {
  const cleanNumber = String(SITE_CONFIG.whatsappNumber).replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);
  // Jika nomor masih placeholder (misal mengandung X), gunakan wa.me/?text= agar tetap valid saat diuji
  if (!cleanNumber || isPlaceholderWhatsapp(SITE_CONFIG.whatsappNumber)) {
    return `https://wa.me/?text=${encodedMessage}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

function createPackageWhatsAppUrl(pkg) {
  const message = `Halo ${SITE_CONFIG.brandName}, saya tertarik dengan paket ${pkg.displayName} (${pkg.price} ${pkg.period}). Mohon informasi lebih lanjut. Terima kasih.`;
  return buildWhatsAppUrl(message);
}

/* ============================================================================
 * RENDERING SECTIONS
 * ============================================================================ */

function initContactConfig() {
  const waLink = document.getElementById("contact-whatsapp-link");
  const waText = document.getElementById("contact-whatsapp-text");
  const igLink = document.getElementById("contact-instagram-link");
  const igText = document.getElementById("contact-instagram-text");
  const emailLink = document.getElementById("contact-email-link");
  const emailText = document.getElementById("contact-email-text");
  const footerWaLink = document.getElementById("footer-whatsapp-link");
  const footerIgLink = document.getElementById("footer-instagram-link");
  const placeholderNotice = document.getElementById("placeholder-config-notice");

  const defaultWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}, saya ingin konsultasi mengenai layanan social media management.`
  );

  const waDisplay = isPlaceholderWhatsapp(SITE_CONFIG.whatsappNumber)
    ? `${SITE_CONFIG.whatsappNumber} (Placeholder)`
    : `+${SITE_CONFIG.whatsappNumber}`;

  const igDisplay = SITE_CONFIG.instagramUrl.includes("yourusername")
    ? "@yourusername (Placeholder)"
    : SITE_CONFIG.instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@");

  const emailDisplay =
    SITE_CONFIG.email === "hello@example.com"
      ? `${SITE_CONFIG.email} (Placeholder)`
      : SITE_CONFIG.email;

  if (waLink) waLink.href = defaultWaUrl;
  if (waText) waText.textContent = waDisplay;
  if (footerWaLink) footerWaLink.href = defaultWaUrl;

  if (igLink) igLink.href = SITE_CONFIG.instagramUrl;
  if (igText) igText.textContent = igDisplay;
  if (footerIgLink) footerIgLink.href = SITE_CONFIG.instagramUrl;

  if (emailLink) emailLink.href = `mailto:${SITE_CONFIG.email}`;
  if (emailText) emailText.textContent = emailDisplay;

  const hasCustomConfig =
    !isPlaceholderWhatsapp(SITE_CONFIG.whatsappNumber) &&
    !SITE_CONFIG.instagramUrl.includes("yourusername") &&
    SITE_CONFIG.email !== "hello@example.com";

  if (placeholderNotice && hasCustomConfig) {
    placeholderNotice.classList.add("hidden");
  }
}

function renderPricingCards() {
  const container = document.getElementById("pricing-cards");
  if (!container) return;

  container.innerHTML = PACKAGES_DATA.map((pkg) => {
    const cardClasses = pkg.popular
      ? "relative flex flex-col justify-between rounded-3xl border-2 border-terracotta bg-white p-7 shadow-lg"
      : "relative flex flex-col justify-between rounded-3xl border border-border-subtle bg-white p-7 shadow-sm";

    const badgeHtml = pkg.popular
      ? `<span class="absolute -top-3.5 right-6 rounded-full bg-terracotta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">${pkg.badgeLabel}</span>`
      : "";

    const ctaClasses = pkg.popular
      ? "mt-8 inline-flex w-full items-center justify-center rounded-full bg-terracotta px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
      : "mt-8 inline-flex w-full items-center justify-center rounded-full bg-charcoal px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta";

    const itemsHtml = pkg.inclusions
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-charcoal">
          <svg class="mt-0.5 h-4 w-4 shrink-0 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span>${item}</span>
        </li>`
      )
      .join("");

    return `
      <article class="${cardClasses}">
        ${badgeHtml}
        <div>
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-terracotta">${pkg.name}</h3>
          <div class="mt-3 flex items-baseline gap-1.5">
            <span class="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">${pkg.price}</span>
            <span class="text-sm font-medium text-muted">${pkg.period}</span>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-muted">${pkg.description}</p>
          <ul class="mt-6 space-y-2.5 border-t border-border-subtle pt-5">
            ${itemsHtml}
          </ul>
        </div>
        <a
          href="${createPackageWhatsAppUrl(pkg)}"
          target="_blank"
          rel="noopener noreferrer"
          class="${ctaClasses}"
        >
          ${pkg.ctaText}
        </a>
      </article>
    `;
  }).join("");
}

function renderComparisonTable() {
  const tbody = document.getElementById("comparison-table-body");
  if (!tbody) return;

  tbody.innerHTML = COMPARISON_ROWS.map(
    (row) => `
      <tr class="hover:bg-cream/60">
        <th scope="row" class="px-5 py-3.5 font-semibold text-charcoal">${row.feature}</th>
        <td class="px-5 py-3.5 text-muted">${row.start}</td>
        <td class="bg-terracotta/5 px-5 py-3.5 font-semibold text-charcoal">${row.grow}</td>
        <td class="px-5 py-3.5 text-muted">${row.pro}</td>
      </tr>
    `
  ).join("");
}

function renderPortfolio(filter = "All") {
  const grid = document.getElementById("portfolio-grid");
  const emptyState = document.getElementById("portfolio-empty");
  if (!grid || !emptyState) return;

  const filtered =
    filter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="group overflow-hidden rounded-2xl border border-border-subtle bg-white transition-all hover:-translate-y-0.5 hover:shadow-md">
        <div class="relative aspect-[4/3] overflow-hidden bg-beige">
          <img
            src="${item.image}"
            alt="${item.alt}"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            width="600"
            height="450"
          />
          <span class="absolute left-3 top-3 rounded-full bg-charcoal/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream">
            Demo Placeholder
          </span>
        </div>
        <div class="p-5">
          <p class="text-xs font-semibold uppercase tracking-wider text-terracotta">${item.category}</p>
          <h3 class="mt-1 text-base font-bold text-charcoal">${item.title}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-muted">${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll(".portfolio-filter-btn");
  const resetBtn = document.getElementById("portfolio-reset-btn");

  function setActiveFilter(selectedFilter) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === selectedFilter;
      btn.setAttribute("aria-pressed", String(isMatch));
      if (isMatch) {
        btn.classList.remove("border-border-subtle", "bg-white", "text-charcoal", "hover:bg-beige");
        btn.classList.add("border-charcoal", "bg-charcoal", "text-cream");
      } else {
        btn.classList.remove("border-charcoal", "bg-charcoal", "text-cream");
        btn.classList.add("border-border-subtle", "bg-white", "text-charcoal", "hover:bg-beige");
      }
    });
    renderPortfolio(selectedFilter);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveFilter(btn.dataset.filter || "All");
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      setActiveFilter("All");
    });
  }

  renderPortfolio("All");
}

function initFaqAccordion() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  faqList.innerHTML = FAQ_ITEMS.map((item, idx) => {
    const btnId = `faq-btn-${idx}`;
    const panelId = `faq-panel-${idx}`;
    return `
      <div class="faq-item rounded-2xl border border-border-subtle bg-white" data-open="false">
        <h3>
          <button
            id="${btnId}"
            type="button"
            class="faq-trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-charcoal sm:px-6 sm:text-base"
            aria-expanded="false"
            aria-controls="${panelId}"
          >
            <span>${item.question}</span>
            <span class="faq-icon inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-beige text-charcoal" aria-hidden="true">+</span>
          </button>
        </h3>
        <div id="${panelId}" role="region" aria-labelledby="${btnId}" class="faq-panel">
          <div class="faq-panel-inner">
            <p class="border-t border-border-subtle/70 px-5 py-4 text-sm leading-relaxed text-muted sm:px-6">
              ${item.answer}
            </p>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const triggers = faqList.querySelectorAll(".faq-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const parentItem = trigger.closest(".faq-item");
      const isCurrentlyOpen = parentItem.dataset.open === "true";

      // Tutup item lain agar fokus tetap rapi
      faqList.querySelectorAll(".faq-item").forEach((item) => {
        item.dataset.open = "false";
        const btn = item.querySelector(".faq-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!isCurrentlyOpen) {
        parentItem.dataset.open = "true";
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ============================================================================
 * INTERACTIONS: MOBILE MENU, CONTACT FORM, SCROLL REVEAL, BACK TO TOP
 * ============================================================================ */

function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const openIcon = document.getElementById("menu-icon-open");
  const closeIcon = document.getElementById("menu-icon-close");
  const navLinks = document.querySelectorAll(".mobile-nav-link");

  if (!toggleBtn || !mobileMenu) return;

  function setMenuOpen(isOpen) {
    mobileMenu.classList.toggle("hidden", !isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    if (openIcon) openIcon.classList.toggle("hidden", isOpen);
    if (closeIcon) closeIcon.classList.toggle("hidden", !isOpen);
  }

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("input-name");
  const businessInput = document.getElementById("input-business");
  const whatsappInput = document.getElementById("input-whatsapp");
  const packageSelect = document.getElementById("input-package");
  const messageInput = document.getElementById("input-message");
  const feedbackEl = document.getElementById("form-feedback");

  const errorMap = {
    name: document.getElementById("error-name"),
    business: document.getElementById("error-business"),
    whatsapp: document.getElementById("error-whatsapp"),
  };

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
      inputEl.setAttribute("aria-invalid", "true");
      inputEl.classList.add("border-red-600");
    } else {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
      inputEl.removeAttribute("aria-invalid");
      inputEl.classList.remove("border-red-600");
    }
  }

  function validateForm() {
    let isValid = true;
    const nameVal = nameInput.value.trim();
    const businessVal = businessInput.value.trim();
    const whatsappVal = whatsappInput.value.trim();

    if (!nameVal) {
      setFieldError(nameInput, errorMap.name, "Nama wajib diisi.");
      isValid = false;
    } else {
      setFieldError(nameInput, errorMap.name, "");
    }

    if (!businessVal) {
      setFieldError(businessInput, errorMap.business, "Nama bisnis wajib diisi.");
      isValid = false;
    } else {
      setFieldError(businessInput, errorMap.business, "");
    }

    const digitsOnly = whatsappVal.replace(/[^\d]/g, "");
    if (!whatsappVal) {
      setFieldError(whatsappInput, errorMap.whatsapp, "Nomor WhatsApp wajib diisi.");
      isValid = false;
    } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      setFieldError(
        whatsappInput,
        errorMap.whatsapp,
        "Masukkan nomor WhatsApp yang valid (9–15 digit angka)."
      );
      isValid = false;
    } else {
      setFieldError(whatsappInput, errorMap.whatsapp, "");
    }

    return isValid;
  }

  [nameInput, businessInput, whatsappInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const name = nameInput.value.trim();
    const business = businessInput.value.trim();
    const whatsapp = whatsappInput.value.trim();
    const selectedPackage = packageSelect.value;
    const notes = messageInput.value.trim() || "-";

    const templateMessage = [
      `Halo ${SITE_CONFIG.brandName}, saya ingin konsultasi layanan social media management.`,
      "",
      `Nama: ${name}`,
      `Nama bisnis: ${business}`,
      `Nomor WhatsApp: ${whatsapp}`,
      `Paket yang diminati: ${selectedPackage}`,
      `Kebutuhan: ${notes}`,
      "",
      "Mohon informasi lebih lanjut. Terima kasih.",
    ].join("\n");

    const waUrl = buildWhatsAppUrl(templateMessage);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (feedbackEl) {
      feedbackEl.textContent =
        "Halaman WhatsApp telah dibuka dengan pesan yang sudah disiapkan. Silakan tinjau dan tekan kirim di aplikasi WhatsApp Anda.";
      feedbackEl.classList.remove("hidden");
    }
  });
}

function initScrollEffects() {
  const backToTopBtn = document.getElementById("back-to-top");
  const navbar = document.getElementById("navbar");

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      if (backToTopBtn) {
        const show = scrollY > 400;
        backToTopBtn.classList.toggle("hidden", !show);
        backToTopBtn.classList.toggle("inline-flex", show);
      }
      if (navbar) {
        navbar.classList.toggle("shadow-sm", scrollY > 12);
      }
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Scroll reveal respecting prefers-reduced-motion
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ============================================================================
 * INITIALIZE APP
 * ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initContactConfig();
  renderPricingCards();
  renderComparisonTable();
  initPortfolioFilters();
  initFaqAccordion();
  initMobileMenu();
  initContactForm();
  initScrollEffects();
});
