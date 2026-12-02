// ORANTIBUS — Serviço de Liturgia Diária (API Liturgia Diária v3)
// Documentação: https://github.com/Dancrf/liturgia-diaria/blob/main/docs/v3/README.md

window.OrantibusLiturgia = (function () {
  const API_BASE_URL = "https://liturgia.up.railway.app/v3/";
  const CACHE_PREFIX = "orantibus_liturgia_v3_";
  const REQUEST_TIMEOUT_MS = 8000;

  function sanitizeText(str) {
    if (!str || typeof str !== "string") return "";
    return str
      .replace(/[✠✝✚†✦❖]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function formatBiblicalText(str) {
    const cleaned = sanitizeText(str);
    if (!cleaned) return "";
    // Insere espaço sutil entre número de versículo colado à palavra (ex: "29Jesus" -> "29 Jesus")
    return cleaned
      .replace(/([.!?…])(\d+)/g, "$1 $2")
      .replace(/(\d+[a-z]?)([A-ZÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇ“"])/g, "$1 $2")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractGospelHighlight(textoEvangelho) {
    const formatted = formatBiblicalText(textoEvangelho);
    if (!formatted) return "";

    // Tenta destacar uma fala direta de Jesus entre aspas tipográficas ou normais
    const quoteMatch = formatted.match(/[“"]([^”"]{45,260})[”"]/);
    if (quoteMatch && quoteMatch[1]) {
      return `“${quoteMatch[1].trim()}”`;
    }

    // Caso contrário, extrai um trecho inicial equilibrado sem cortar palavras
    if (formatted.length <= 220) {
      return `“${formatted}”`;
    }
    const truncated = formatted.slice(0, 220).replace(/\s+\S*$/, "").replace(/[,;:\s]+$/, "");
    return `“${truncated}…”`;
  }

  function readCache(cacheKey) {
    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function writeCache(cacheKey, payload) {
    try {
      // Remove caches de dias anteriores para manter o localStorage enxuto
      const keysToRemove = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(CACHE_PREFIX) && key !== cacheKey) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((k) => window.localStorage.removeItem(k));
      window.localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch (_) {
      // Ignora erro de quota ou navegação privada restrita
    }
  }

  function getPrincipalCelebration(apiData) {
    if (!apiData || !Array.isArray(apiData.celebracoes) || apiData.celebracoes.length === 0) {
      return null;
    }
    return apiData.celebracoes.find((c) => c.principal === true) || apiData.celebracoes[0];
  }

  function parseLiturgiaResponse(apiData) {
    const celebracao = getPrincipalCelebration(apiData);
    if (!celebracao) {
      throw new Error("Nenhuma celebração encontrada no retorno da API.");
    }

    const leituras = Array.isArray(celebracao.leituras) ? celebracao.leituras : [];
    const findByType = (tipo) => leituras.find((l) => l.tipo === tipo) || null;

    const evangelhoItem = findByType("evangelho");
    const salmoItem = findByType("salmo");
    const evangelhoOpcao =
      evangelhoItem && Array.isArray(evangelhoItem.opcoes) && evangelhoItem.opcoes[0]
        ? evangelhoItem.opcoes[0]
        : null;
    const salmoOpcao =
      salmoItem && Array.isArray(salmoItem.opcoes) && salmoItem.opcoes[0]
        ? salmoItem.opcoes[0]
        : null;

    return {
      data: sanitizeText(apiData.data || ""),
      liturgia: sanitizeText(celebracao.liturgia || ""),
      cor: sanitizeText(celebracao.cor || ""),
      oracoes: {
        coleta: sanitizeText(celebracao.oracoes && celebracao.oracoes.coleta),
        oferendas: sanitizeText(celebracao.oracoes && celebracao.oracoes.oferendas),
        comunhao: sanitizeText(celebracao.oracoes && celebracao.oracoes.comunhao)
      },
      antifonas: {
        entrada: sanitizeText(celebracao.antifonas && celebracao.antifonas.entrada),
        comunhao: sanitizeText(celebracao.antifonas && celebracao.antifonas.comunhao)
      },
      evangelho: evangelhoOpcao
        ? {
            rotulo: sanitizeText(evangelhoItem.rotulo || "Evangelho"),
            referencia: sanitizeText(evangelhoOpcao.referencia || ""),
            titulo: sanitizeText(evangelhoOpcao.titulo || "Proclamação do Evangelho"),
            texto: formatBiblicalText(evangelhoOpcao.texto || ""),
            destaque: extractGospelHighlight(evangelhoOpcao.texto || "")
          }
        : null,
      salmo: salmoOpcao
        ? {
            rotulo: sanitizeText(salmoItem.rotulo || "Salmo Responsorial"),
            referencia: sanitizeText(salmoOpcao.referencia || ""),
            refrao: sanitizeText(salmoOpcao.refrao || ""),
            texto: formatBiblicalText(salmoOpcao.texto || "")
          }
        : null,
      leituras: leituras.map((item) => {
        const opcao = Array.isArray(item.opcoes) && item.opcoes[0] ? item.opcoes[0] : {};
        return {
          ordem: item.ordem,
          tipo: item.tipo,
          rotulo: sanitizeText(item.rotulo || ""),
          referencia: sanitizeText(opcao.referencia || ""),
          titulo: sanitizeText(opcao.titulo || ""),
          refrao: sanitizeText(opcao.refrao || ""),
          texto: formatBiblicalText(opcao.texto || "")
        };
      })
    };
  }

  async function fetchLiturgia(dateObj) {
    const dateInfo =
      window.OrantibusShared && typeof window.OrantibusShared.getLiturgicalDate === "function"
        ? window.OrantibusShared.getLiturgicalDate(dateObj)
        : (function () {
            const now = dateObj || new Date();
            const dia = String(now.getDate()).padStart(2, "0");
            const mes = String(now.getMonth() + 1).padStart(2, "0");
            const ano = String(now.getFullYear());
            return { dia, mes, ano, isoKey: `${ano}-${mes}-${dia}`, formattedBR: `${dia}/${mes}/${ano}` };
          })();

    const cacheKey = `${CACHE_PREFIX}${dateInfo.isoKey}`;
    const cached = readCache(cacheKey);
    if (cached && cached.evangelho && cached.evangelho.texto) {
      return cached;
    }

    const url = `${API_BASE_URL}?dia=${encodeURIComponent(dateInfo.dia)}&mes=${encodeURIComponent(dateInfo.mes)}&ano=${encodeURIComponent(dateInfo.ano)}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller
      ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      : null;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        throw new Error(`API Liturgia Diária respondeu com status ${response.status}`);
      }

      const rawData = await response.json();
      const parsed = parseLiturgiaResponse(rawData);
      writeCache(cacheKey, parsed);
      return parsed;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  function renderHomeLiturgia(liturgiaData) {
    if (!liturgiaData) return;

    const dateLabelEl = document.getElementById("liturgy-date-label");
    const verseTextEl = document.getElementById("daily-verse-text");
    const verseRefEl = document.getElementById("daily-verse-ref");
    const summaryEl = document.getElementById("liturgy-summary-text");
    const metaLabelEl = document.getElementById("liturgy-meta-label");

    if (dateLabelEl && liturgiaData.liturgia) {
      dateLabelEl.textContent = liturgiaData.liturgia;
    }

    if (liturgiaData.evangelho) {
      if (verseTextEl && liturgiaData.evangelho.destaque) {
        verseTextEl.textContent = liturgiaData.evangelho.destaque;
      }
      if (verseRefEl) {
        const refSuffix = liturgiaData.evangelho.referencia
          ? ` (${liturgiaData.evangelho.referencia})`
          : "";
        verseRefEl.textContent = `— ${liturgiaData.evangelho.titulo || "Evangelho"}${refSuffix}`;
      }
    }

    if (summaryEl) {
      const coletaOuAntifona = liturgiaData.oracoes.coleta || liturgiaData.antifonas.entrada;
      if (coletaOuAntifona) {
        summaryEl.textContent = coletaOuAntifona;
      }
    }

    if (metaLabelEl) {
      const partes = [];
      if (liturgiaData.data) partes.push(liturgiaData.data);
      if (liturgiaData.cor) partes.push(`Cor Litúrgica: ${liturgiaData.cor}`);
      if (partes.length > 0) {
        metaLabelEl.textContent = partes.join(" · ");
      }
    }

    // Atualiza o Modal de Leituras Completas
    const modalSubtitleEl = document.getElementById("liturgy-modal-subtitle");
    const modalTitleEl = document.getElementById("liturgy-modal-title");
    const modalBodyEl = document.getElementById("liturgy-modal-body");

    if (modalSubtitleEl) {
      const subParts = ["Liturgia da Palavra"];
      if (liturgiaData.data) subParts.push(liturgiaData.data);
      if (liturgiaData.cor) subParts.push(`Cor ${liturgiaData.cor}`);
      modalSubtitleEl.textContent = subParts.join(" · ");
    }

    if (modalTitleEl && liturgiaData.liturgia) {
      modalTitleEl.textContent = liturgiaData.liturgia;
    }

    if (modalBodyEl && Array.isArray(liturgiaData.leituras) && liturgiaData.leituras.length > 0) {
      const blocks = [];

      if (liturgiaData.oracoes.coleta) {
        blocks.push(`
          <div class="p-space-md bg-surface-container-low rounded-DEFAULT border border-outline-variant/20">
            <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-1">Oração do Dia (Coleta)</span>
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(liturgiaData.oracoes.coleta)}</p>
          </div>
        `);
      }

      liturgiaData.leituras.forEach((leitura) => {
        const refLabel = leitura.referencia ? ` (${escapeHtml(leitura.referencia)})` : "";
        const headerLabel = `${escapeHtml(leitura.rotulo || "Leitura")}${refLabel}`;

        if (leitura.tipo === "salmo") {
          const stanzas = (leitura.texto || "")
            .split(/\n+/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => `<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(line)}</p>`)
            .join("");

          blocks.push(`
            <div class="p-space-md bg-surface-container rounded-DEFAULT space-y-space-xs">
              <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">${headerLabel}</span>
              ${
                leitura.refrao
                  ? `<p class="font-quote-sacred text-quote-sacred text-primary italic">“${escapeHtml(leitura.refrao)}”</p>`
                  : ""
              }
              <div class="space-y-2 pt-1">${stanzas}</div>
            </div>
          `);
          return;
        }

        const isEvangelho = leitura.tipo === "evangelho";
        const closingLine = isEvangelho
          ? "Palavra da Salvação. — Glória a vós, Senhor."
          : leitura.tipo === "leitura"
            ? "Palavra do Senhor. — Graças a Deus."
            : "";

        blocks.push(`
          <div class="space-y-space-xs">
            <span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">${headerLabel}</span>
            ${
              leitura.titulo
                ? `<p class="font-label-md text-label-md text-primary font-semibold">${escapeHtml(leitura.titulo)}</p>`
                : ""
            }
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${escapeHtml(leitura.texto)}</p>
            ${
              closingLine
                ? `<p class="font-label-caps text-label-caps text-primary uppercase tracking-widest pt-1">${closingLine}</p>`
                : ""
            }
          </div>
        `);
      });

      modalBodyEl.innerHTML = blocks.join("");
    }
  }

  async function initHomeLiturgia() {
    const section = document.getElementById("liturgia-diaria");
    if (!section) return null;

    try {
      const liturgiaData = await fetchLiturgia();
      renderHomeLiturgia(liturgiaData);
      return liturgiaData;
    } catch (err) {
      console.warn("[ORANTIBUS] Não foi possível carregar a Liturgia Diária da API; mantendo texto padrão.", err);
      return null;
    }
  }

  return {
    fetchLiturgia,
    parseLiturgiaResponse,
    renderHomeLiturgia,
    initHomeLiturgia
  };
})();
