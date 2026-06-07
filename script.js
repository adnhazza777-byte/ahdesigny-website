// Ah.Designy Website Scripts

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header-content");
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", function () {
    const isActive = mobileMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isActive);

    menuToggle.textContent = isActive ? "✕" : "☰";
  });

  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mobileMenu.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}// Close mobile menu when clicking outside
document.addEventListener("click", function (event) {
  const isClickInsideMenu = mobileMenu && mobileMenu.contains(event.target);
  const isClickOnToggle = menuToggle && menuToggle.contains(event.target);

  if (
    mobileMenu &&
    menuToggle &&
    mobileMenu.classList.contains("active") &&
    !isClickInsideMenu &&
    !isClickOnToggle
  ) {
    mobileMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  }
});

// Close mobile menu on scroll
window.addEventListener("scroll", function () {
  if (mobileMenu && menuToggle && mobileMenu.classList.contains("active")) {
    mobileMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  }
});

// Smart WhatsApp messages by page
const whatsappMessages = {
  "index.html": "مرحبا، أريد الاستفسار عن خدمات Ah.Designy للتصميم والطباعة",
  "graphic-design-services-abu-dhabi.html": "مرحبا، أريد طلب خدمة تصميم جرافيك من Ah.Designy",
  "printing-services-abu-dhabi.html": "مرحبا، أريد الاستفسار عن خدمات الطباعة من Ah.Designy",
  "sticker-printing-abu-dhabi.html": "مرحبا، أريد طلب تصميم وطباعة ستيكرات من Ah.Designy",
  "roll-up-banner-printing-uae.html": "مرحبا، أريد طلب تصميم وطباعة رول أب ستاند من Ah.Designy",
  "school-poster-design-abu-dhabi.html": "مرحبا، أريد طلب تصميم بوستر مدرسي من Ah.Designy",
  "brand-identity-design-uae.html": "مرحبا، أريد طلب تصميم هوية بصرية من Ah.Designy",
  "social-media-design-uae.html": "مرحبا، أريد طلب تصميم سوشيال ميديا من Ah.Designy",
  "banner-printing-abu-dhabi.html": "مرحبا، أريد طلب تصميم وطباعة بنر إعلاني من Ah.Designy",
  "poster-design-uae.html": "مرحبا، أريد طلب تصميم بوستر تسويقي من Ah.Designy",
  "graduation-printing-uae.html": "مرحبا، أريد طلب تصميم وطباعة توزيعات تخرج من Ah.Designy"
};

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const whatsappText = whatsappMessages[currentPage] || whatsappMessages["index.html"];
const whatsappUrl = `https://wa.me/971505543898?text=${encodeURIComponent(whatsappText)}`;

document.querySelectorAll('a[href*="wa.me/971505543898"]').forEach(function (link) {
  link.href = whatsappUrl;
});

// Cloudflare Web Analytics - Auto Inject
(function () {
  if (document.querySelector('script[src*="static.cloudflareinsights.com/beacon.min.js"]')) {
    return;
  }

  const cfAnalytics = document.createElement("script");
  cfAnalytics.defer = true;
  cfAnalytics.src = "https://static.cloudflareinsights.com/beacon.min.js";

  cfAnalytics.setAttribute(
    "data-cf-beacon",
    '{"token":"a8268e8f42f142308f25fc8d26bf311a"}'
  );

  document.body.appendChild(cfAnalytics);
})();

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();
    const serviceType = document.getElementById("serviceType").value.trim();
    const size = document.getElementById("size").value.trim();
    const quantity = document.getElementById("quantity").value.trim();
    const requestType = document.getElementById("requestType").value.trim();
    const deliveryDate = document.getElementById("deliveryDate").value.trim();
    const notes = document.getElementById("notes").value.trim();

    const message =
`مرحبا، أريد طلب عرض سعر من Ah.Designy

الاسم: ${customerName || "غير محدد"}
نوع الخدمة: ${serviceType || "غير محدد"}
المقاس: ${size || "غير محدد"}
الكمية: ${quantity || "غير محدد"}
نوع الطلب: ${requestType || "غير محدد"}
موعد التسليم: ${deliveryDate || "غير محدد"}
ملاحظات: ${notes || "لا توجد"}

شكراً لكم`;

    const whatsappUrl = `https://wa.me/971505543898?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  });
}// Smart Quote Wizard
const wizardQuestion = document.getElementById("wizardQuestion");
const wizardDescription = document.getElementById("wizardDescription");
const wizardOptions = document.getElementById("wizardOptions");
const wizardStepText = document.getElementById("wizardStepText");
const wizardProgressTitle = document.getElementById("wizardProgressTitle");
const wizardProgressFill = document.getElementById("wizardProgressFill");
const wizardIcon = document.getElementById("wizardIcon");
const quoteSummary = document.getElementById("quoteSummary");
const nextStepBtn = document.getElementById("nextStep");
const prevStepBtn = document.getElementById("prevStep");
const sendQuoteWhatsapp = document.getElementById("sendQuoteWhatsapp");

if (wizardQuestion && wizardOptions) {
  const quoteAnswers = {
    service: "",
    idea: "",
    designReady: "",
    printNeeded: "",
    size: "",
    quantity: "",
    urgent: "",
    delivery: "",
    notes: ""
  };

  const quoteSteps = [
    {
      key: "service",
      icon: "🎯",
      title: "ما نوع الخدمة التي تريدها؟",
      desc: "اختر الخدمة الأقرب لطلبك حتى نجهز لك عرض السعر المناسب.",
      type: "cards",
      options: [
  ["تصميم جرافيك", "إعلانات، بوسترات، منشورات"],
  ["طباعة ستيكرات", "للمنتجات، الهدايا، التغليف"],
  ["تصميم ستيكرات شيت", "ستيكرات شيت للبراندات والهدايا والمناسبات"],
  ["رول أب ستاند", "للمعارض، المحلات والشركات"],
  ["بوستر مدرسي", "مشاريع ولوحات تعليمية"],
  ["سوشيال ميديا", "إنستغرام، إعلانات، محتوى بصري"],
  ["هوية بصرية", "شعار، ألوان، خطوط"],
  ["بنرات ولوحات", "واجهات، إعلانات، فعاليات"],
  ["توزيعات مناسبات", "تخرج، هدايا، مناسبات"],
  ["ثيمات ودعوات إلكترونية", "دعوات زفاف، تخرج، مولود، وتصاميم واتساب"],
  ["دعوة زفاف", "دعوة زفاف أو ملكة أو خطوبة بتصميم أنيق"],
  ["صور معرس", "تصميم صور تهنئة ومباركة للمعرس"],
  ["جريدة تخرج", "تصميم جريدة تخرج أو تهنئة خريج"],
  ["مباركة مولود", "تصميم مباركة مولود وثيم استقبال"],
  ["ثيم تخرج", "ثيمات تخرج، كروت، ستيكرات، وعبارات"],
  ["تصميم منيو", "منيو مطاعم وكوفيهات وقائمة أسعار"],
  ["طلبات وخطابات رسمية", "صياغة وتنسيق طلب أو خطاب رسمي"],
  ["عروض PowerPoint", "عروض مدرسية وجامعية ومشاريع طلاب"],
  ["خدمات مكتبية وتنسيق ملفات", "PDF و Word ونماذج وتجهيز مستندات"],
  ["تصميم شعار وهوية بصرية", "شعار، ألوان، خطوط، وهوية مشروع"]
]
    },
    {
      key: "idea",
      icon: "💡",
      title: "هل لديك فكرة واضحة؟",
      desc: "هل تعرف الشكل المطلوب تقريباً، أم تحتاج مساعدتنا في ترتيب الفكرة؟",
      type: "yesno",
      options: ["نعم، عندي فكرة واضحة", "لا، أحتاج مساعدتكم"]
    },
    {
      key: "designReady",
      icon: "📁",
      title: "هل لديك تصميم جاهز؟",
      desc: "اختر نعم إذا عندك ملف جاهز وتريد طباعته أو تعديله.",
      type: "yesno",
      options: ["نعم، عندي تصميم جاهز", "لا، أحتاج تصميم من الصفر"]
    },
    {
      key: "printNeeded",
      icon: "🖨️",
      title: "هل تحتاج طباعة أيضاً؟",
      desc: "هل تريد تصميم فقط، أم تصميم مع طباعة وتجهيز؟",
      type: "yesno",
      options: ["نعم، أحتاج طباعة", "لا، أحتاج تصميم فقط"]
    },
    {
      key: "size",
      icon: "📐",
      title: "ما المقاس المطلوب؟",
      desc: "اكتب المقاس إذا كان معروفاً، مثل 70×50 سم أو A1 أو 85×200 سم.",
      type: "input",
      placeholder: "مثال: 70×50 سم / A1 / 85×200 سم"
    },
    {
      key: "quantity",
      icon: "🔢",
      title: "ما الكمية المطلوبة؟",
      desc: "اكتب الكمية التقريبية حتى يكون عرض السعر أدق.",
      type: "input",
      placeholder: "مثال: 100 ستيكر / 1 رول أب / 10 بوسترات"
    },
    {
      key: "urgent",
      icon: "⚡",
      title: "هل الطلب مستعجل؟",
      desc: "اختر إذا كان لديك موعد قريب أو تحتاج التنفيذ بسرعة.",
      type: "yesno",
      options: ["نعم، الطلب مستعجل", "لا، الموعد عادي"]
    },
    {
      key: "delivery",
      icon: "🗓️",
      title: "متى تحتاج التسليم؟",
      desc: "اكتب الموعد المطلوب أو الفترة المناسبة للتسليم.",
      type: "input",
      placeholder: "مثال: اليوم / خلال يومين / هذا الأسبوع"
    },
    {
      key: "notes",
      icon: "📝",
      title: "هل لديك ملاحظات إضافية؟",
      desc: "اكتب أي تفاصيل مثل الألوان، الفكرة، وجود شعار، أو رابط مثال يعجبك.",
      type: "textarea",
      placeholder: "اكتب ملاحظاتك هنا..."
    }
  ];

  let currentStep = 0;

  function renderWizardStep() {
    const step = quoteSteps[currentStep];

    wizardIcon.textContent = step.icon;
    wizardQuestion.textContent = step.title;
    wizardDescription.textContent = step.desc;
    wizardStepText.textContent = `الخطوة ${currentStep + 1} من ${quoteSteps.length}`;
    wizardProgressTitle.textContent = "تفاصيل طلب عرض السعر";
    wizardProgressFill.style.width = `${((currentStep + 1) / quoteSteps.length) * 100}%`;

    wizardOptions.innerHTML = "";

    if (step.type === "cards") {
      step.options.forEach(function (item) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-card";
        if (quoteAnswers[step.key] === item[0]) button.classList.add("active");

        button.innerHTML = `${item[0]}<small>${item[1]}</small>`;

        button.addEventListener("click", function () {
          quoteAnswers[step.key] = item[0];
          updateSummary();
          renderWizardStep();
        });

        wizardOptions.appendChild(button);
      });
    }

    if (step.type === "yesno") {
      step.options.forEach(function (option) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-pill";
        if (quoteAnswers[step.key] === option) button.classList.add("active");

        button.textContent = option;

        button.addEventListener("click", function () {
          quoteAnswers[step.key] = option;
          updateSummary();
          renderWizardStep();
        });

        wizardOptions.appendChild(button);
      });
    }

    if (step.type === "input") {
      const input = document.createElement("input");
      input.className = "wizard-input";
      input.placeholder = step.placeholder;
      input.value = quoteAnswers[step.key];

      input.addEventListener("input", function () {
        quoteAnswers[step.key] = input.value;
        updateSummary();
      });

      wizardOptions.appendChild(input);
      setTimeout(() => input.focus(), 50);
    }

    if (step.type === "textarea") {
      const textarea = document.createElement("textarea");
      textarea.className = "wizard-textarea";
      textarea.placeholder = step.placeholder;
      textarea.value = quoteAnswers[step.key];

      textarea.addEventListener("input", function () {
        quoteAnswers[step.key] = textarea.value;
        updateSummary();
      });

      wizardOptions.appendChild(textarea);
      setTimeout(() => textarea.focus(), 50);
    }

    prevStepBtn.style.visibility = currentStep === 0 ? "hidden" : "visible";
    nextStepBtn.textContent = currentStep === quoteSteps.length - 1 ? "عرض الملخص" : "التالي";
  }

  function updateSummary() {
    const labels = {
      service: "نوع الخدمة",
      idea: "الفكرة",
      designReady: "التصميم الجاهز",
      printNeeded: "الطباعة",
      size: "المقاس",
      quantity: "الكمية",
      urgent: "الاستعجال",
      delivery: "موعد التسليم",
      notes: "ملاحظات"
    };

    const entries = Object.entries(quoteAnswers).filter(([key, value]) => value && value.trim() !== "");

    if (entries.length === 0) {
      quoteSummary.innerHTML = "<p>ابدأ بالإجابة على الأسئلة وسيظهر ملخص طلبك هنا بشكل تلقائي.</p>";
      return;
    }

    quoteSummary.innerHTML = entries.map(([key, value]) => {
      return `
        <div class="summary-item">
          <strong>${labels[key]}</strong>
          <span>${value}</span>
        </div>
      `;
    }).join("");
  }

  function sendQuoteToWhatsapp() {
    const message =
`مرحبا، أريد طلب عرض سعر من Ah.Designy

نوع الخدمة: ${quoteAnswers.service || "غير محدد"}
الفكرة: ${quoteAnswers.idea || "غير محدد"}
هل يوجد تصميم جاهز؟ ${quoteAnswers.designReady || "غير محدد"}
هل تحتاج طباعة؟ ${quoteAnswers.printNeeded || "غير محدد"}
المقاس: ${quoteAnswers.size || "غير محدد"}
الكمية: ${quoteAnswers.quantity || "غير محدد"}
هل الطلب مستعجل؟ ${quoteAnswers.urgent || "غير محدد"}
موعد التسليم: ${quoteAnswers.delivery || "غير محدد"}
ملاحظات: ${quoteAnswers.notes || "لا توجد"}

شكراً لكم`;

    const whatsappUrl = `https://wa.me/971505543898?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  }

  nextStepBtn.addEventListener("click", function () {
    if (currentStep < quoteSteps.length - 1) {
      currentStep++;
      renderWizardStep();
    } else {
      updateSummary();
      sendQuoteWhatsapp.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  prevStepBtn.addEventListener("click", function () {
    if (currentStep > 0) {
      currentStep--;
      renderWizardStep();
    }
  });

  sendQuoteWhatsapp.addEventListener("click", sendQuoteToWhatsapp);

  renderWizardStep();
  updateSummary();
}// Home FAQ Accordion
const homeFaqItems = document.querySelectorAll(".home-faq-item");

if (homeFaqItems.length) {
  homeFaqItems.forEach((item) => {
    const question = item.querySelector(".home-faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      homeFaqItems.forEach((faq) => {
        faq.classList.remove("active");
      });

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}// Dynamic Breadcrumb Schema for SEO
(function () {
  // لا تضيف Breadcrumb إذا كان موجود مسبقاً في الصفحة
  const existingSchema = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
    .some((script) => script.textContent.includes('"BreadcrumbList"'));

  if (existingSchema) return;

  const siteUrl = "https://ahdesigny.pages.dev";
  const path = window.location.pathname.replace("/", "") || "index.html";

  const pages = {
    "index.html": "الرئيسية",
    "all-services.html": "كل الخدمات",
    "quote.html": "طلب عرض سعر",
    "about.html": "من نحن",
    "portfolio.html": "الأعمال",
    "blog.html": "المدونة",
    "print-size-guide-uae.html": "دليل مقاسات التصميم والطباعة",
    "faq.html": "الأسئلة الشائعة",

    "stickers-printing-abu-dhabi.html": "تصميم وطباعة ستيكرات",
    "sticker-sheet-design-uae.html": "تصميم ستيكرات شيت",
    "cup-stickers-printing-uae.html": "ستيكرات أكواب الشاي والكوفي",
    "event-invitations-themes-uae.html": "ثيمات ودعوات إلكترونية",
    "cv-design-abu-dhabi.html": "تصميم سيرة ذاتية CV",
    "school-posters-abu-dhabi.html": "بوسترات مدرسية",
    "roll-up-banner-printing-abu-dhabi.html": "رول أب وبنرات",
    "office-services-abu-dhabi.html": "خدمات مكتبية وتنسيق ملفات",
    "social-media-design-uae2.html": "إعلانات واتساب وإنستغرام",
    "logo-brand-identity-abu-dhabi.html": "شعار وهوية بصرية",
    "design-printing-services-abu-dhabi.html": "خدمات تصميم وطباعة",
    "menu-design-abu-dhabi.html": "تصميم منيو",
    "graduation-gifts-printing-uae.html": "توزيعات تخرج ومناسبات",
    "banner-signage-design-abu-dhabi.html": "بنرات ولوحات إعلانية",
    "official-letters-requests-uae.html": "طلبات وخطابات رسمية",
    "student-projects-powerpoint-uae.html": "PowerPoint ومشاريع طلاب"
  };

  const currentName = pages[path] || document.title.replace("| Ah.Designy", "").trim();
  const currentUrl = path === "index.html" ? `${siteUrl}/` : `${siteUrl}/${path}`;

  let itemListElement = [];

  if (path === "index.html") {
    itemListElement = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": `${siteUrl}/`
      }
    ];
  } else if (path === "all-services.html") {
    itemListElement = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": `${siteUrl}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "كل الخدمات",
        "item": `${siteUrl}/all-services.html`
      }
    ];
  } else {
    itemListElement = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": `${siteUrl}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "كل الخدمات",
        "item": `${siteUrl}/all-services.html`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": currentName,
        "item": currentUrl
      }
    ];
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": itemListElement
  };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(breadcrumbSchema);
  document.head.appendChild(script);
})();
// Dynamic Service Schema for SEO
(function () {
  const existingServiceSchema = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
    .some((script) => script.textContent.includes('"@type":"Service"') || script.textContent.includes('"@type": "Service"'));

  if (existingServiceSchema) return;

  const siteUrl = "https://ahdesigny.pages.dev";
  const path = window.location.pathname.replace("/", "") || "index.html";

  const services = {
    "stickers-printing-abu-dhabi.html": {
      name: "تصميم وطباعة ستيكرات",
      description: "خدمة تصميم وطباعة ستيكرات للمنتجات، الكوفيهات، التغليف، الهدايا، والمناسبات في أبوظبي والإمارات."
    },
    "sticker-sheet-design-uae.html": {
      name: "تصميم ستيكرات شيت",
      description: "تصميم ستيكرات شيت مخصصة للبراندات، المنتجات، الهدايا، المناسبات، الأطفال، والكوفيهات في الإمارات."
    },
    "event-invitations-themes-uae.html": {
      name: "تصميم ثيمات ودعوات إلكترونية",
      description: "تصميم دعوات إلكترونية، دعوات زفاف، صور معرس، جريدة تخرج، ثيم تخرج، ومباركة مولود في الإمارات."
    },
    "cv-design-abu-dhabi.html": {
      name: "تصميم سيرة ذاتية CV",
      description: "تصميم وتنسيق سيرة ذاتية عربية أو إنجليزية، وتحديث CV بشكل مرتب وجاهز للإرسال."
    },
    "school-posters-abu-dhabi.html": {
      name: "تصميم بوسترات مدرسية",
      description: "تصميم بوسترات مدرسية ومشاريع طلاب ولوحات تعليمية جاهزة للطباعة في أبوظبي والإمارات."
    },
    "roll-up-banner-printing-abu-dhabi.html": {
      name: "تصميم رول أب وبنرات",
      description: "تصميم رول أب ستاند وبنرات إعلانية للمعارض، المحلات، الشركات، العروض، والفعاليات."
    },
    "office-services-abu-dhabi.html": {
      name: "خدمات مكتبية وتنسيق ملفات",
      description: "تنسيق ملفات PDF وWord، تجهيز مستندات ونماذج، وخدمات مكتبية للأفراد والمشاريع."
    },
    "social-media-design-uae2.html": {
      name: "تصميم إعلانات واتساب وإنستغرام",
      description: "تصميم منشورات وإعلانات سوشيال ميديا للواتساب والإنستغرام والعروض التسويقية."
    },
    "logo-brand-identity-abu-dhabi.html": {
      name: "تصميم شعار وهوية بصرية",
      description: "تصميم شعار وهوية بصرية تشمل الألوان والخطوط والنظام البصري للمشاريع والبراندات."
    },
    "design-printing-services-abu-dhabi.html": {
      name: "خدمات تصميم وطباعة",
      description: "خدمات تصميم جرافيك وطباعة في أبوظبي والإمارات تشمل الستيكرات، البوسترات، البنرات، والرول أب."
    },
    "menu-design-abu-dhabi.html": {
      name: "تصميم منيو مطاعم وكوفيهات",
      description: "تصميم منيو مطاعم وكوفيهات، قائمة أسعار، منيو PDF، ومنيو واتساب جاهز للطباعة أو النشر."
    },
    "graduation-gifts-printing-uae.html": {
      name: "تصميم وطباعة توزيعات تخرج ومناسبات",
      description: "تصميم وطباعة توزيعات تخرج، كروت مناسبات، ستيكرات، تغليف هدايا، وتوزيعات مخصصة."
    },
    "banner-signage-design-abu-dhabi.html": {
      name: "تصميم بنرات ولوحات إعلانية",
      description: "تصميم بنرات ولافتات ولوحات إعلانية للمحلات والشركات والعروض والفعاليات في أبوظبي."
    },
    "official-letters-requests-uae.html": {
      name: "كتابة طلبات وخطابات رسمية",
      description: "صياغة وتنسيق طلبات رسمية وخطابات ورسائل إدارية بأسلوب واضح وجاهز للطباعة."
    },
    "student-projects-powerpoint-uae.html": {
      name: "تصميم عروض PowerPoint ومشاريع طلاب",
      description: "تصميم عروض PowerPoint ومشاريع مدرسية وجامعية وبوسترات تعليمية للطلاب والمدارس."
    },
    "cup-stickers-printing-uae.html": {
  name: "تصميم وطباعة ستيكرات أكواب الشاي والكوفي",
  description: "تصميم وطباعة ستيكرات أكواب الشاي والكوفي للكوفيهات، الكافيهات، الضيافة، المناسبات، والمشاريع الصغيرة في الإمارات."
},
  };

  const service = services[path];

  if (!service) return;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "provider": {
      "@type": "ProfessionalService",
      "name": "Ah.Designy",
      "url": siteUrl,
      "telephone": "+971505543898",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Abu Dhabi",
        "addressCountry": "AE"
      }
    },
    "areaServed": {
      "@type": "Country",
      "name": "United Arab Emirates"
    },
    "url": `${siteUrl}/${path}`,
    "serviceType": service.name
  };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(serviceSchema);
  document.head.appendChild(script);
})();
// WhatsApp Source Tracking
(function () {
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me/971505543898"]');

  if (!whatsappLinks.length) return;

  const pageTitles = {
    "/": "الصفحة الرئيسية",
    "/index.html": "الصفحة الرئيسية",
    "/all-services.html": "كل الخدمات",
    "/quote.html": "طلب عرض سعر",
    "/about.html": "من نحن",
    "/portfolio.html": "الأعمال",
    "/blog.html": "المدونة",
    "/print-size-guide-uae.html": "دليل مقاسات التصميم والطباعة",
    "/faq.html": "الأسئلة الشائعة",

    "/design-printing-services-abu-dhabi.html": "خدمات تصميم وطباعة",
    "/stickers-printing-abu-dhabi.html": "تصميم وطباعة ستيكرات",
    "/sticker-sheet-design-uae.html": "تصميم ستيكرات شيت",
    "/event-invitations-themes-uae.html": "ثيمات ودعوات إلكترونية",
    "/roll-up-banner-printing-abu-dhabi.html": "رول أب وبنرات",
    "/banner-signage-design-abu-dhabi.html": "بنرات ولوحات إعلانية",
    "/school-posters-abu-dhabi.html": "بوسترات مدرسية",
    "/social-media-design-uae2.html": "إعلانات واتساب وإنستغرام",
    "/logo-brand-identity-abu-dhabi.html": "شعار وهوية بصرية",
    "/menu-design-abu-dhabi.html": "تصميم منيو",
    "/graduation-gifts-printing-uae.html": "توزيعات تخرج ومناسبات",
    "/cv-design-abu-dhabi.html": "تصميم سيرة ذاتية CV",
    "/office-services-abu-dhabi.html": "خدمات مكتبية وتنسيق ملفات",
    "/official-letters-requests-uae.html": "طلبات وخطابات رسمية",
    "/cup-stickers-printing-uae.html": "ستيكرات أكواب الشاي والكوفي",
    "/student-projects-powerpoint-uae.html": "PowerPoint ومشاريع طلاب"
  };

  const currentPath = window.location.pathname;
  const pageName = pageTitles[currentPath] || document.title.replace("| Ah.Designy", "").trim() || "صفحة غير محددة";
  const pageUrl = window.location.href.split("?")[0];

  whatsappLinks.forEach((link) => {
    const href = link.getAttribute("href");

    try {
      const url = new URL(href);
      const oldText = url.searchParams.get("text") || "مرحباً Ah.Designy، أريد الاستفسار عن خدمة.";

      const trackingText =
        oldText +
        "\n\n---" +
        "\nمصدر الطلب: " + pageName +
        "\nرابط الصفحة: " + pageUrl;

      url.searchParams.set("text", trackingText);

      link.setAttribute("href", url.toString());
      link.classList.add("whatsapp-track");
    } catch (error) {
      console.warn("WhatsApp tracking skipped for:", href);
    }
  });
})();

// Auto Service CTA for service pages
(function () {
  const servicePages = [
    "/design-printing-services-abu-dhabi.html",
    "/stickers-printing-abu-dhabi.html",
    "/sticker-sheet-design-uae.html",
    "/cup-stickers-printing-uae.html",
    "/event-invitations-themes-uae.html",
    "/roll-up-banner-printing-abu-dhabi.html",
    "/banner-signage-design-abu-dhabi.html",
    "/school-posters-abu-dhabi.html",
    "/social-media-design-uae2.html",
    "/logo-brand-identity-abu-dhabi.html",
    "/menu-design-abu-dhabi.html",
    "/graduation-gifts-printing-uae.html",
    "/cv-design-abu-dhabi.html",
    "/office-services-abu-dhabi.html",
    "/official-letters-requests-uae.html",
    "/student-projects-powerpoint-uae.html"
  ];

  let currentPath = window.location.pathname.endsWith("/")
  ? window.location.pathname.slice(0, -1)
  : window.location.pathname;

if (currentPath && !currentPath.includes(".html")) {
  currentPath = currentPath + ".html";
}

if (!servicePages.includes(currentPath)) return;
  if (document.querySelector(".auto-service-cta")) return;

  const pageTitle =
    document.querySelector("h1")?.textContent?.trim() ||
    document.title.replace("| Ah.Designy", "").trim();

  const cta = document.createElement("div");
  cta.className = "auto-service-cta";

  cta.innerHTML = `
    <div>
      <strong>مهتم بهذه الخدمة؟</strong>
      <span>${pageTitle}</span>
    </div>
    <a target="_blank" href="https://wa.me/971505543898?text=${encodeURIComponent("مرحباً Ah.Designy، أريد الاستفسار عن: " + pageTitle)}">
      اطلب عبر واتساب
    </a>
  `;

  document.body.appendChild(cta);
})();
// Auto Related Services for service pages
document.addEventListener("DOMContentLoaded", function () {
  const relatedServicesData = {
    "sticker-sheet-design-uae": [
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["ثيمات ودعوات إلكترونية", "event-invitations-themes-uae.html"],
      ["توزيعات تخرج ومناسبات", "graduation-gifts-printing-uae.html"],
      ["تصميم منيو", "menu-design-abu-dhabi.html"]
    ],

    "event-invitations-themes-uae": [
      ["تصميم ستيكرات شيت", "sticker-sheet-design-uae.html"],
      ["توزيعات تخرج ومناسبات", "graduation-gifts-printing-uae.html"],
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["بوسترات مدرسية", "school-posters-abu-dhabi.html"]
    ],

    "stickers-printing-abu-dhabi": [
      ["تصميم ستيكرات شيت", "sticker-sheet-design-uae.html"],
      ["تصميم منيو", "menu-design-abu-dhabi.html"],
      ["توزيعات تخرج ومناسبات", "graduation-gifts-printing-uae.html"],
      ["ثيمات ودعوات إلكترونية", "event-invitations-themes-uae.html"]
    ],

    "roll-up-banner-printing-abu-dhabi": [
      ["بنرات ولوحات إعلانية", "banner-signage-design-abu-dhabi.html"],
      ["خدمات تصميم وطباعة", "design-printing-services-abu-dhabi.html"],
      ["إعلانات واتساب وإنستغرام", "social-media-design-uae2.html"],
      ["تصميم شعار وهوية بصرية", "logo-brand-identity-abu-dhabi.html"]
    ],

    "school-posters-abu-dhabi": [
      ["PowerPoint ومشاريع طلاب", "student-projects-powerpoint-uae.html"],
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["خدمات تصميم وطباعة", "design-printing-services-abu-dhabi.html"],
      ["طلبات وخطابات رسمية", "official-letters-requests-uae.html"]
    ],

    "menu-design-abu-dhabi": [
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["تصميم ستيكرات شيت", "sticker-sheet-design-uae.html"],
      ["إعلانات واتساب وإنستغرام", "social-media-design-uae2.html"],
      ["تصميم شعار وهوية بصرية", "logo-brand-identity-abu-dhabi.html"]
    ],

    "social-media-design-uae2": [
      ["تصميم شعار وهوية بصرية", "logo-brand-identity-abu-dhabi.html"],
      ["تصميم منيو", "menu-design-abu-dhabi.html"],
      ["خدمات تصميم وطباعة", "design-printing-services-abu-dhabi.html"],
      ["بنرات ولوحات إعلانية", "banner-signage-design-abu-dhabi.html"]
    ],

    "logo-brand-identity-abu-dhabi": [
      ["إعلانات واتساب وإنستغرام", "social-media-design-uae2.html"],
      ["تصميم منيو", "menu-design-abu-dhabi.html"],
      ["خدمات تصميم وطباعة", "design-printing-services-abu-dhabi.html"],
      ["بنرات ولوحات إعلانية", "banner-signage-design-abu-dhabi.html"]
    ],

    "cv-design-abu-dhabi": [
      ["خدمات مكتبية وتنسيق ملفات", "office-services-abu-dhabi.html"],
      ["طلبات وخطابات رسمية", "official-letters-requests-uae.html"],
      ["PowerPoint ومشاريع طلاب", "student-projects-powerpoint-uae.html"],
      ["كل الخدمات", "all-services.html"]
    ],

    "office-services-abu-dhabi": [
      ["تصميم سيرة ذاتية CV", "cv-design-abu-dhabi.html"],
      ["طلبات وخطابات رسمية", "official-letters-requests-uae.html"],
      ["PowerPoint ومشاريع طلاب", "student-projects-powerpoint-uae.html"],
      ["كل الخدمات", "all-services.html"]
    ],

    "official-letters-requests-uae": [
      ["خدمات مكتبية وتنسيق ملفات", "office-services-abu-dhabi.html"],
      ["تصميم سيرة ذاتية CV", "cv-design-abu-dhabi.html"],
      ["PowerPoint ومشاريع طلاب", "student-projects-powerpoint-uae.html"],
      ["كل الخدمات", "all-services.html"]
    ],

    "student-projects-powerpoint-uae": [
      ["بوسترات مدرسية", "school-posters-abu-dhabi.html"],
      ["خدمات مكتبية وتنسيق ملفات", "office-services-abu-dhabi.html"],
      ["طلبات وخطابات رسمية", "official-letters-requests-uae.html"],
      ["تصميم سيرة ذاتية CV", "cv-design-abu-dhabi.html"]
    ],

    "graduation-gifts-printing-uae": [
      ["ثيمات ودعوات إلكترونية", "event-invitations-themes-uae.html"],
      ["تصميم ستيكرات شيت", "sticker-sheet-design-uae.html"],
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["بوسترات مدرسية", "school-posters-abu-dhabi.html"]
    ],

    "design-printing-services-abu-dhabi": [
      ["تصميم وطباعة ستيكرات", "stickers-printing-abu-dhabi.html"],
      ["رول أب وبنرات", "roll-up-banner-printing-abu-dhabi.html"],
      ["بنرات ولوحات إعلانية", "banner-signage-design-abu-dhabi.html"],
      ["تصميم ستيكرات شيت", "sticker-sheet-design-uae.html"]
    ],

    "banner-signage-design-abu-dhabi": [
      ["رول أب وبنرات", "roll-up-banner-printing-abu-dhabi.html"],
      ["خدمات تصميم وطباعة", "design-printing-services-abu-dhabi.html"],
      ["إعلانات واتساب وإنستغرام", "social-media-design-uae2.html"],
      ["تصميم شعار وهوية بصرية", "logo-brand-identity-abu-dhabi.html"]
    ]
  };

  const pageKey = window.location.pathname
    .split("/")
    .pop()
    .replace(".html", "");

  const relatedServices = relatedServicesData[pageKey];

  if (!relatedServices || document.querySelector(".auto-related-services")) return;

  const section = document.createElement("section");
  section.className = "auto-related-services";

  section.innerHTML = `
    <div class="container">
      <div class="auto-related-head">
        <span class="section-badge">خدمات مرتبطة</span>
        <h2>قد تحتاج أيضاً إلى</h2>
        <p>خدمات قريبة من طلبك تساعدك تكمل مشروعك بشكل أجمل وأوضح.</p>
      </div>

      <div class="auto-related-grid">
        ${relatedServices.map(([title, link]) => `
          <a class="auto-related-card" href="${link}">
            <span>${title}</span>
            <strong>عرض التفاصيل</strong>
          </a>
        `).join("")}
      </div>
    </div>
  `;

  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.before(section);
  } else {
    document.body.appendChild(section);
  }
});// Smooth Page Load
window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    document.body.classList.add("page-loaded");
  });
});

// Smooth Page Exit for internal links
document.querySelectorAll("a[href]").forEach((link) => {
  const href = link.getAttribute("href");

  if (
    href &&
    !href.startsWith("#") &&
    !href.startsWith("https://") &&
    !href.startsWith("http://") &&
    !href.startsWith("mailto:") &&
    !href.startsWith("tel:") &&
    !link.hasAttribute("target") &&
    href.includes(".html")
  ) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      document.body.classList.add("page-exit");
      setTimeout(() => {
        window.location.href = href;
      }, 300);
    });
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Reveal Sections on Scroll
const revealElements = document.querySelectorAll(
  "section, .quick-service-card, .package-card, .portfolio-card, .tip-card, .footer-col, .home-faq-item"
);

revealElements.forEach((element) => {
  element.classList.add("reveal-on-scroll");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});