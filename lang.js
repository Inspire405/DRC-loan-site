const TRANSLATIONS = {
  en: {
    loanLabels: {
      "frais-scolaires": "School fees loan",
      personnel: "Personal loan",
      entreprise: "Business loan",
      urgence: "Emergency loan"
    },
    footer: "Airtel Loans DRC • 8% flat rate • Repayment via Airtel Money",
    index: {
      pageTitle: "Airtel Loans DRC",
      badge: "Airtel Money • DRC",
      heading: "Airtel Loans",
      subtitle: "Fast application in Congolese Francs (FC) • 8% flat rate",
      amountLabel: "Loan amount (FC)",
      principalLabel: "Requested amount",
      interestLabel: "Interest (8% flat)",
      totalLabel: "Total to repay",
      loanTypeLabel: "Loan type",
      fullNameLabel: "Full name",
      fullNamePlaceholder: "e.g. Jean Mukendi Kabila",
      occupationLabel: "Job / Occupation",
      occupationPlaceholder: "e.g. Trader, Teacher, Driver",
      submitBtn: "Continue →"
    },
    details: {
      pageTitle: "Loan Confirmation – Airtel DRC",
      back: "← Edit application",
      heading: "Your loan summary",
      phoneLabel: "Airtel Money DRC number (+243)",
      phonePlaceholder: "e.g. +243 990 000 000",
      submitBtn: "Get SMS code →",
      defaultName: "Applicant",
      defaultOccupation: "Not specified",
      breakdown: (p, i) => `Principal: ${p} + 8% interest: ${i}`
    },
    verify: {
      pageTitle: "SMS Verification – Airtel Loans DRC",
      back: "← Back to summary",
      heading: "SMS Verification",
      cardTitle: "Verification code",
      descBefore: "Enter the 4-digit code sent by SMS to ",
      descAfter: ".",
      submitBtn: "Confirm code",
      resendBtn: "Resend code",
      defaultName: "Applicant",
      confirmed: (code, name, label, phone) =>
        `Code (${code}) confirmed for ${name} — ${label} on ${phone}.`,
      resent: (phone) => `New SMS code sent to ${phone}.`
    }
  },
  fr: {
    loanLabels: {
      "frais-scolaires": "Prêt frais scolaires",
      personnel: "Prêt personnel",
      entreprise: "Prêt entreprise",
      urgence: "Prêt d'urgence"
    },
    footer: "Airtel Prêts RDC • Taux fixe 8% • Remboursement via Airtel Money",
    index: {
      pageTitle: "Airtel Prêts RDC",
      badge: "Airtel Money • RDC",
      heading: "Airtel Prêts",
      subtitle: "Demande rapide en Francs Congolais (FC) • Taux fixe de 8%",
      amountLabel: "Montant du prêt (FC)",
      principalLabel: "Montant demandé",
      interestLabel: "Intérêt (8% fixe)",
      totalLabel: "Total à rembourser",
      loanTypeLabel: "Type de prêt",
      fullNameLabel: "Nom complet",
      fullNamePlaceholder: "Ex: Jean Mukendi Kabila",
      occupationLabel: "Emploi / Profession",
      occupationPlaceholder: "Ex: Commerçant, Enseignant, Chauffeur",
      submitBtn: "Continuer →"
    },
    details: {
      pageTitle: "Confirmation du Prêt – Airtel RDC",
      back: "← Modifier la demande",
      heading: "Résumé de votre prêt",
      phoneLabel: "Numéro Airtel Money RDC (+243)",
      phonePlaceholder: "Ex: +243 990 000 000",
      submitBtn: "Recevoir le code SMS →",
      defaultName: "Demandeur",
      defaultOccupation: "Non précisé",
      breakdown: (p, i) => `Principal : ${p} + Intérêt 8% : ${i}`
    },
    verify: {
      pageTitle: "Vérification SMS – Airtel Prêts RDC",
      back: "← Retour au résumé",
      heading: "Vérification par SMS",
      cardTitle: "Code de vérification",
      descBefore: "Entrez le code à 4 chiffres reçu par SMS au ",
      descAfter: ".",
      submitBtn: "Confirmer le code",
      resendBtn: "Renvoyer le code",
      defaultName: "Demandeur",
      confirmed: (code, name, label, phone) =>
        `Code (${code}) validé pour ${name} — ${label} sur ${phone}.`,
      resent: (phone) => `Nouveau code SMS envoyé au ${phone}.`
    }
  }
};

function getInitialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "fr") {
    localStorage.setItem("siteLang", fromUrl);
    return fromUrl;
  }
  const saved = localStorage.getItem("siteLang");
  return saved === "fr" ? "fr" : "en";
}

function formatFC(value, lang = getInitialLang()) {
  const locale = lang === "fr" ? "fr-FR" : "en-US";
  return `${Math.round(value).toLocaleString(locale)} FC`;
}

function mountLangSwitcher(onChange) {
  let current = getInitialLang();
  document.documentElement.lang = current;

  const buttons = Array.from(document.querySelectorAll(".lang-btn"));
  function syncButtons() {
    buttons.forEach((btn) => {
      const active = btn.dataset.lang === current;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next !== "en" && next !== "fr") return;
      current = next;
      localStorage.setItem("siteLang", current);
      document.documentElement.lang = current;
      syncButtons();
      onChange(current);
    });
  });

  syncButtons();
  onChange(current);
  return () => current;
}
