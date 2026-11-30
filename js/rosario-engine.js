// ORANTIBUS — Motor de Progressão do Santo Terço Mariano
// Compartilhado entre terco-mariano-oracao.html e terco-mariano-contemplativo.html

window.OrantibusRosaryEngine = (function () {
  function buildSequence(groupData) {
    const steps = [
      {
        stageId: "sinal",
        stageIndex: 0,
        mysteryIndex: 0,
        prayerKey: "sinalDaCruz",
        decadeLabel: "Orações Iniciais",
        heading: "Sinal da Santa Cruz",
        counterLabel: "Rito Inicial",
        beadNum: 1,
        beadMax: 1,
        isAveDecade: false,
        nextHint: "Próximo: Credo Apostólico"
      },
      {
        stageId: "credo",
        stageIndex: 1,
        mysteryIndex: 0,
        prayerKey: "credo",
        decadeLabel: "Orações Iniciais",
        heading: "Símbolo dos Apóstolos",
        counterLabel: "Profissão de Fé",
        beadNum: 1,
        beadMax: 1,
        isAveDecade: false,
        nextHint: "Próximo: Pai Nosso & 3 Ave Marias"
      },
      {
        stageId: "preliminares",
        stageIndex: 2,
        mysteryIndex: 0,
        prayerKey: "paiNosso",
        decadeLabel: "Contas Iniciais",
        heading: "Pai Nosso Inicial",
        counterLabel: "Preliminar",
        beadNum: 1,
        beadMax: 4,
        isAveDecade: false,
        nextHint: "Próximo: 3 Ave Marias (Fé, Esperança, Caridade)"
      }
    ];

    const virtues = ["pelo aumento da Fé", "pelo aumento da Esperança", "pelo aumento da Caridade"];
    for (let i = 1; i <= 3; i++) {
      steps.push({
        stageId: "preliminares",
        stageIndex: 2,
        mysteryIndex: 0,
        prayerKey: "aveMaria",
        decadeLabel: "Contas Iniciais",
        heading: `${i}ª Ave-Maria (${virtues[i - 1]})`,
        counterLabel: "Preliminar",
        beadNum: i + 1,
        beadMax: 4,
        isAveDecade: false,
        nextHint: i < 3 ? `Próximo: ${i + 1}ª Ave-Maria` : "Próximo: I Mistério"
      });
    }

    // 5 Mistérios (Pai Nosso + 10 Ave Marias + Glória & Jaculatória)
    groupData.mysteries.forEach((m, idx) => {
      const stageIndex = 3 + idx;
      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        prayerKey: "paiNosso",
        decadeLabel: m.ordinal,
        heading: `${m.roman} Mistério ${groupData.shortName}`,
        counterLabel: "Pai Nosso",
        beadNum: 0,
        beadMax: 10,
        isAveDecade: true,
        nextHint: "Próximo: 1ª Ave-Maria da Dezena"
      });

      for (let b = 1; b <= 10; b++) {
        steps.push({
          stageId: `misterio-${idx + 1}`,
          stageIndex,
          mysteryIndex: idx,
          prayerKey: "aveMaria",
          decadeLabel: m.ordinal,
          heading: `${m.roman} Mistério ${groupData.shortName}`,
          counterLabel: "Ave-Maria",
          beadNum: b,
          beadMax: 10,
          isAveDecade: true,
          nextHint: b < 10 ? `Próximo: Conta ${b + 1} de 10` : "Próximo: Glória & Jaculatória de Fátima"
        });
      }

      steps.push({
        stageId: `misterio-${idx + 1}`,
        stageIndex,
        mysteryIndex: idx,
        prayerKey: "gloria",
        decadeLabel: m.ordinal,
        heading: `${m.roman} Mistério — Encerramento`,
        counterLabel: "Glória",
        beadNum: 10,
        beadMax: 10,
        isAveDecade: true,
        nextHint: idx < 4 ? `Próximo: ${groupData.mysteries[idx + 1].roman} Mistério` : "Próximo: Salve Rainha"
      });
    });

    // Salve Rainha
    steps.push({
      stageId: "salve",
      stageIndex: 8,
      mysteryIndex: 4,
      prayerKey: "salveRainha",
      decadeLabel: "Encerramento do Terço",
      heading: "Salve Rainha",
      counterLabel: "Conclusão",
      beadNum: 1,
      beadMax: 1,
      isAveDecade: false,
      nextHint: "Concluir o Santo Terço"
    });

    return steps;
  }

  function init(config) {
    const params = new URLSearchParams(window.location.search);
    const defaultGroupKey =
      (window.OrantibusShared && window.OrantibusShared.getTodayMysteryRecommendation().key) || "gozosos";
    const groupKey = params.get("grupo") && window.OrantibusRosaryData.groups[params.get("grupo")]
      ? params.get("grupo")
      : defaultGroupKey;

    const groupData = window.OrantibusRosaryData.groups[groupKey];
    const sequence = buildSequence(groupData);

    // Start directly on 1st Mystery, Bead 1 (or specified ?misterio=1..5)
    const reqMystery = parseInt(params.get("misterio") || "1", 10);
    const safeMystery = Math.min(5, Math.max(1, isNaN(reqMystery) ? 1 : reqMystery));
    let currentStepIndex = sequence.findIndex(
      (s) => s.stageId === `misterio-${safeMystery}` && s.prayerKey === "aveMaria" && s.beadNum === 1
    );
    if (currentStepIndex < 0) currentStepIndex = 0;

    let currentLang = "pt";
    let isGuideExpanded = false;
    let isAudioPlaying = false;
    let audioNodes = null;

    function pad2(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function render() {
      const step = sequence[currentStepIndex];
      const mystery = groupData.mysteries[step.mysteryIndex];
      const prayer = window.OrantibusRosaryData.prayers[step.prayerKey];

      // Group header / breadcrumb
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      const setHTML = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = val;
      };

      setText("group-banner-title", `${groupData.name} — ${groupData.daysLabel}`);
      setText("group-banner-intention", `Intenção: ${groupData.intention}`);
      setText("header-group-pill", groupData.name);

      // Artwork & mystery metadata
      const imgEl = document.getElementById("mystery-artwork");
      if (imgEl && imgEl.src !== mystery.image) {
        imgEl.src = mystery.image;
        imgEl.alt = mystery.title;
      }
      setText("mystery-artwork-badge", config.mode === "contemplativo" ? mystery.artworkTitle : mystery.artworkCaption);
      setText("mystery-top-inscription", `${mystery.roman} Mistério ${groupData.shortName}`);
      setText("mystery-subtitle", mystery.subtitle);
      setText("mystery-title", mystery.title);
      setText("mystery-quote", mystery.quote);
      setText("mystery-reference", mystery.reference);
      setText("mystery-virtue", config.mode === "contemplativo" ? `Fruto: ${mystery.virtueShort}` : mystery.virtueShort);
      setText("mystery-meditation", mystery.meditation);
      setText("mystery-meditation-author", `— ${mystery.meditationAuthor}`);
      setText("mystery-fruit", `Fruto: ${mystery.fruit}`);
      setText("mystery-guidance", mystery.guidance);

      // Right panel header
      setText("decade-ordinal", step.decadeLabel);
      setText("decade-heading", step.heading);
      setText("counter-label", step.counterLabel);
      setText("bead-current-num", pad2(step.beadNum));
      setText("bead-total-num", `/ ${step.beadMax}`);
      setText("decade-type-label", `Dezena ${groupData.adjective}`);

      const indicatorText = step.isAveDecade
        ? step.prayerKey === "paiNosso"
          ? "Pai Nosso da Dezena • Em oração"
          : step.prayerKey === "gloria"
            ? "Glória & Jaculatória • Encerrando dezena"
            : `Conta ${step.beadNum} de 10 • Em oração`
        : `${step.heading} • Em oração`;
      setText("bead-indicator-text", indicatorText);

      const completedCount = step.isAveDecade ? Math.max(0, step.beadNum - (step.prayerKey === "aveMaria" ? 1 : 0)) : 0;
      setText("beads-completed-count", config.mode === "contemplativo" ? `${completedCount} concluídas` : `${completedCount} rezadas`);
      setText("next-step-hint", step.nextHint);

      // Update 10 bead nodes
      const nodes = document.querySelectorAll(".bead-node");
      nodes.forEach((node, idx) => {
        const bNum = idx + 1;
        if (config.mode === "contemplativo") {
          node.className = "bead-node relative z-10 rounded-full flex items-center justify-center font-label-caps transition-transform";
          if (step.isAveDecade && step.prayerKey === "aveMaria" && bNum < step.beadNum) {
            node.classList.add("w-6", "h-6", "bg-secondary", "text-on-primary", "text-[10px]", "hover:scale-110");
            node.innerHTML = "✓";
          } else if (step.isAveDecade && step.prayerKey === "gloria") {
            node.classList.add("w-6", "h-6", "bg-secondary", "text-on-primary", "text-[10px]", "hover:scale-110");
            node.innerHTML = "✓";
          } else if (step.isAveDecade && step.prayerKey === "aveMaria" && bNum === step.beadNum) {
            node.classList.add("active", "w-7", "h-7", "bg-primary", "text-on-primary", "text-[11px]", "font-bold", "shadow-md", "ring-2", "ring-secondary", "ring-offset-2", "ring-offset-surface-container-lowest", "scale-110");
            node.innerHTML = String(bNum);
          } else {
            node.classList.add("w-6", "h-6", "bg-surface-container-high", "text-on-surface-variant", "border", "border-outline-variant/50", "text-[10px]", "hover:scale-110", "hover:border-secondary");
            node.innerHTML = String(bNum);
          }
        } else {
          node.className = "bead-node relative z-10 rounded-full flex items-center justify-center font-label-caps transition-all";
          if ((step.isAveDecade && step.prayerKey === "aveMaria" && bNum < step.beadNum) || (step.isAveDecade && step.prayerKey === "gloria")) {
            node.classList.add("w-7", "h-7", "bg-secondary", "text-on-primary", "text-[10px]", "shadow-sm", "hover:scale-110");
            node.innerHTML = `<span>${bNum}</span>`;
          } else if (step.isAveDecade && step.prayerKey === "aveMaria" && bNum === step.beadNum) {
            node.classList.add("active", "w-9", "h-9", "bg-primary", "text-on-primary", "text-[12px]", "font-bold", "shadow-lg", "ring-4", "ring-secondary-container", "scale-110");
            node.innerHTML = `<span class="animate-pulse">${bNum}</span>`;
          } else {
            node.classList.add("w-7", "h-7", "bg-surface-container-highest", "text-on-surface-variant", "text-[10px]", "hover:scale-110", "hover:bg-secondary-fixed");
            node.innerHTML = `<span>${bNum}</span>`;
          }
        }
      });

      // Prayer texts PT & LA
      setText("prayer-label-pt", prayer.labelPt);
      setHTML("prayer-part1-pt", prayer.part1Pt);
      setHTML("prayer-part2-pt", prayer.part2Pt);
      setText("prayer-label-la", prayer.labelLa);
      setHTML("prayer-part1-la", prayer.part1La);
      setHTML("prayer-part2-la", prayer.part2La);

      // Update sequence tracker items
      const trackerNodes = document.querySelectorAll("[data-stage-index]");
      trackerNodes.forEach((el) => {
        const sIdx = parseInt(el.getAttribute("data-stage-index"), 10);
        const mysterySlot = sIdx - 3;
        if (mysterySlot >= 0 && mysterySlot < 5) {
          const m = groupData.mysteries[mysterySlot];
          const labelSpan = el.querySelector("[data-stage-label]");
          if (labelSpan) {
            if (config.mode === "contemplativo") {
              labelSpan.textContent = sIdx === step.stageIndex ? `${m.roman} Mistério: ${m.shortTitle}` : `${m.roman} ${m.shortTitle}`;
            } else {
              labelSpan.textContent = sIdx === step.stageIndex ? `${mysterySlot + 1}º Mistério` : m.shortTitle;
            }
          }
        }

        if (config.mode === "contemplativo") {
          el.classList.remove("line-through", "text-outline", "font-bold", "text-primary", "bg-secondary-fixed/40", "px-2", "py-0.5", "rounded", "text-on-surface-variant");
          if (sIdx < step.stageIndex) {
            el.classList.add("text-outline", "line-through");
          } else if (sIdx === step.stageIndex) {
            el.classList.add("font-bold", "text-primary", "bg-secondary-fixed/40", "px-2", "py-0.5", "rounded");
          } else {
            el.classList.add("text-on-surface-variant");
          }
        } else {
          const badge = el.querySelector("[data-stage-badge]");
          el.classList.remove("opacity-60", "opacity-40", "bg-primary-fixed/30", "px-space-sm", "py-space-xs", "rounded-xl");
          if (sIdx < step.stageIndex) {
            el.classList.add("opacity-60");
            if (badge) {
              badge.className = "w-5 h-5 rounded-full bg-surface-container-high flex items-center justify-center text-primary text-[11px] font-label-caps";
              badge.textContent = "✓";
            }
          } else if (sIdx === step.stageIndex) {
            el.classList.add("bg-primary-fixed/30", "px-space-sm", "py-space-xs", "rounded-xl");
            if (badge) {
              badge.className = "w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center text-[10px] font-label-caps font-bold";
              badge.textContent = el.getAttribute("data-stage-symbol") || "•";
            }
          } else {
            el.classList.add("opacity-40");
            if (badge) {
              badge.className = "w-5 h-5 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-[10px] font-label-caps";
              badge.textContent = el.getAttribute("data-stage-symbol") || "•";
            }
          }
        }
      });

      // Update Prev/Next button states
      const prevBtn = document.getElementById("btn-prev-bead");
      const nextBtnLabel = document.getElementById("btn-next-label");
      if (prevBtn) prevBtn.disabled = currentStepIndex === 0;
      if (nextBtnLabel) {
        nextBtnLabel.textContent = currentStepIndex === sequence.length - 1 ? "Concluir Terço" : "Avançar conta";
      }

      // Sync switch-mode link
      const switchLink = document.getElementById("switch-prayer-mode-link");
      if (switchLink) {
        const targetPage = config.mode === "contemplativo" ? "terco-mariano-oracao.html" : "terco-mariano-contemplativo.html";
        switchLink.href = `${targetPage}?grupo=${groupKey}&misterio=${step.mysteryIndex + 1}`;
      }
    }

    function advanceBead() {
      if (currentStepIndex < sequence.length - 1) {
        currentStepIndex++;
        render();
      } else {
        if (window.OrantibusShared) {
          window.OrantibusShared.showToast("Santo Terço concluído! Que Nossa Senhora interceda por vós.", "verified");
        }
        currentStepIndex = 0;
        render();
      }
    }

    function prevBead() {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        render();
      }
    }

    function selectBead(num) {
      const step = sequence[currentStepIndex];
      const target = sequence.findIndex(
        (s) => s.mysteryIndex === step.mysteryIndex && s.prayerKey === "aveMaria" && s.beadNum === num
      );
      if (target >= 0) {
        currentStepIndex = target;
        render();
      }
    }

    function jumpToStage(stageIndex) {
      const target = sequence.findIndex((s) => s.stageIndex === stageIndex);
      if (target >= 0) {
        currentStepIndex = target;
        render();
      }
    }

    function toggleLanguage(lang) {
      currentLang = lang;
      const ptContent = document.getElementById("prayer-content-pt");
      const laContent = document.getElementById("prayer-content-la");
      const ptBtn = document.getElementById("lang-pt-btn");
      const laBtn = document.getElementById("lang-la-btn");
      if (!ptContent || !laContent) return;

      const activeClass =
        config.mode === "contemplativo"
          ? "px-2.5 py-1 rounded bg-primary text-on-primary font-label-caps uppercase tracking-wider text-[10px] transition-colors"
          : "px-space-md py-space-xs rounded-DEFAULT bg-primary text-on-primary font-label-md text-label-md shadow-sm transition-colors";
      const idleClass =
        config.mode === "contemplativo"
          ? "px-2.5 py-1 rounded text-on-surface-variant hover:text-primary font-label-caps uppercase tracking-wider text-[10px] transition-colors"
          : "px-space-md py-space-xs rounded-DEFAULT text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors";

      if (lang === "la") {
        ptContent.classList.add("hidden");
        laContent.classList.remove("hidden");
        laBtn.className = activeClass;
        ptBtn.className = idleClass;
      } else {
        laContent.classList.add("hidden");
        ptContent.classList.remove("hidden");
        ptBtn.className = activeClass;
        laBtn.className = idleClass;
      }
    }

    function toggleExpandGuide() {
      isGuideExpanded = !isGuideExpanded;
      const drawer = document.getElementById("decade-extra-prayers");
      const icon = document.getElementById("guide-expand-icon");
      const label = document.getElementById("guide-expand-label");
      if (!drawer) return;

      if (isGuideExpanded) {
        drawer.classList.remove("hidden");
        if (icon) icon.textContent = config.mode === "contemplativo" ? "expand_less" : "unfold_less";
        if (label) label.textContent = "Ocultar orações de encerramento";
      } else {
        drawer.classList.add("hidden");
        if (icon) icon.textContent = config.mode === "contemplativo" ? "expand_more" : "unfold_more";
        if (label) {
          label.textContent =
            config.mode === "contemplativo"
              ? "Ver orações de encerramento da dezena"
              : "Ver Jaculatória e Glória ao fim da dezena";
        }
      }
    }

    function toggleAudio() {
      isAudioPlaying = !isAudioPlaying;
      const btn = document.getElementById("audio-play-btn");
      const ping = document.getElementById("audio-ping-dot");
      if (isAudioPlaying) {
        if (btn) {
          btn.innerHTML = '<span class="material-symbols-outlined text-[20px]">volume_up</span>';
          btn.className = "w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors";
        }
        if (ping) ping.classList.add("animate-ping");
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            const ctx = new AudioCtx();
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const gain = ctx.createGain();
            osc1.type = "sine";
            osc2.type = "sine";
            osc1.frequency.value = 220; // A3
            osc2.frequency.value = 329.63; // E4 fifth drone
            gain.gain.setValueAtTime(0.001, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5);
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(ctx.destination);
            osc1.start();
            osc2.start();
            audioNodes = { ctx, osc1, osc2, gain };
          }
        } catch (e) {}
      } else {
        if (btn) {
          btn.innerHTML = '<span class="material-symbols-outlined text-[20px]">volume_off</span>';
          btn.className = "w-10 h-10 rounded-full bg-surface-container text-outline flex items-center justify-center hover:bg-surface-container-high transition-colors";
        }
        if (ping) ping.classList.remove("animate-ping");
        if (audioNodes) {
          try {
            audioNodes.osc1.stop();
            audioNodes.osc2.stop();
            audioNodes.ctx.close();
          } catch (e) {}
          audioNodes = null;
        }
      }
    }

    // Expose globally for onclick handlers
    window.advanceBead = advanceBead;
    window.prevBead = prevBead;
    window.selectBead = selectBead;
    window.jumpToStage = jumpToStage;
    window.toggleLanguage = toggleLanguage;
    window.toggleExpandGuide = toggleExpandGuide;
    window.toggleAudio = toggleAudio;

    // Initial render
    render();
  }

  return { init };
})();
