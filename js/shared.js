// ORANTIBUS — Utilitários compartilhados (Recomendação Litúrgica, Menu Mobile, Toast)

window.OrantibusShared = (function () {
  const MYSTERY_SCHEDULE = {
    0: {
      key: "gloriosos",
      name: "Mistérios Gloriosos",
      daysLabel: "Quartas-feiras e Domingos",
      shortDay: "Domingo",
      description:
        "Hoje a Santa Igreja nos convida a contemplar o triunfo da Ressurreição de Cristo e a glória celeste de Maria."
    },
    1: {
      key: "gozosos",
      name: "Mistérios Gozosos",
      daysLabel: "Segundas-feiras e Sábados",
      shortDay: "Segunda-feira",
      description:
        "Hoje a Santa Igreja nos convida a celebrar a Encarnação e a infância do Senhor ao lado da Virgem Mãe."
    },
    2: {
      key: "dolorosos",
      name: "Mistérios Dolorosos",
      daysLabel: "Terças-feiras e Sextas-feiras",
      shortDay: "Terça-feira",
      description:
        "Hoje a Santa Igreja nos convida a meditar a Paixão redentora de Nosso Senhor Jesus Cristo no caminho do Calvário."
    },
    3: {
      key: "gloriosos",
      name: "Mistérios Gloriosos",
      daysLabel: "Quartas-feiras e Domingos",
      shortDay: "Quarta-feira",
      description:
        "Hoje a Santa Igreja nos convida a contemplar o triunfo da Ressurreição de Cristo e a glória celeste de Maria."
    },
    4: {
      key: "luminosos",
      name: "Mistérios Luminosos",
      daysLabel: "Quintas-feiras",
      shortDay: "Quinta-feira",
      description:
        "Hoje a Santa Igreja nos convida a contemplar a luz da vida pública de Cristo e a instituição da Sagrada Eucaristia."
    },
    5: {
      key: "dolorosos",
      name: "Mistérios Dolorosos",
      daysLabel: "Terças-feiras e Sextas-feiras",
      shortDay: "Sexta-feira",
      description:
        "Hoje a Santa Igreja nos convida a meditar a Paixão redentora de Nosso Senhor Jesus Cristo no caminho do Calvário."
    },
    6: {
      key: "gozosos",
      name: "Mistérios Gozosos",
      daysLabel: "Segundas-feiras e Sábados",
      shortDay: "Sábado",
      description:
        "Hoje a Santa Igreja nos convida a celebrar a Encarnação e a infância do Senhor ao lado da Virgem Mãe."
    }
  };

  function getTodayMysteryRecommendation(dateObj) {
    const now = dateObj || new Date();
    return MYSTERY_SCHEDULE[now.getDay()];
  }

  function getLiturgicalDate(dateObj) {
    const now = dateObj || new Date();
    const diaInt = now.getDate();
    const mesInt = now.getMonth() + 1;
    const anoInt = now.getFullYear();

    const dia = String(diaInt).padStart(2, "0");
    const mes = String(mesInt).padStart(2, "0");
    const ano = String(anoInt);

    return {
      dia,
      mes,
      ano,
      diaInt,
      mesInt,
      anoInt,
      isoKey: `${ano}-${mes}-${dia}`,
      formattedBR: `${dia}/${mes}/${ano}`
    };
  }

  function getCanonicalHour(dateObj) {
    const hour = (dateObj || new Date()).getHours();
    if (hour >= 4 && hour < 6) return "Ofício das Leituras";
    if (hour >= 6 && hour < 9) return "Laudes (Manhã)";
    if (hour >= 9 && hour < 12) return "Hora Terça (9h)";
    if (hour >= 12 && hour < 15) return "Hora Sexta (12h)";
    if (hour >= 15 && hour < 18) return "Hora Nona (15h)";
    if (hour >= 18 && hour < 21) return "Vésperas (18h)";
    return "Completas (Noite)";
  }

  function showToast(message, icon) {
    let toast = document.getElementById("orantibus-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "orantibus-toast";
      toast.className = "orantibus-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu-panel");
    if (!toggleBtn || !mobileMenu) return;

    toggleBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !isHidden);
      toggleBtn.setAttribute("aria-expanded", String(isHidden));
    });
  }

  document.addEventListener("DOMContentLoaded", initMobileMenu);

  return {
    getTodayMysteryRecommendation,
    getLiturgicalDate,
    getCanonicalHour,
    showToast
  };
})();
