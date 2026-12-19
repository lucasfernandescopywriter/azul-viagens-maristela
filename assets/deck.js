(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const counterEl = document.getElementById("slide-counter");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const ov = document.getElementById("overview");
  const ovGrid = document.getElementById("ov-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  let current = 0;

  function render(idx) {
    current = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    if (counterEl) {
      counterEl.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
    if (ovGrid) {
      ovGrid.querySelectorAll(".ov-item").forEach((item, i) => {
        item.classList.toggle("current", i === current);
      });
    }
  }

  if (ovGrid) {
    slides.forEach((s, i) => {
      const title = s.getAttribute("data-title") || `Slide ${i + 1}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ov-item";
      btn.innerHTML = `<span>${String(i + 1).padStart(2, "0")}</span><strong>${title}</strong>`;
      btn.addEventListener("click", () => {
        render(i);
        ov.classList.remove("open");
      });
      ovGrid.appendChild(btn);
    });
  }

  prevBtn?.addEventListener("click", () => render(current - 1));
  nextBtn?.addEventListener("click", () => render(current + 1));

  document.getElementById("btn-overview")?.addEventListener("click", () => ov.classList.toggle("open"));
  document.getElementById("btn-close-ov")?.addEventListener("click", () => ov.classList.remove("open"));
  document.getElementById("btn-full")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById("btn-pdf")?.addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      if (e.key === "Escape") document.activeElement.blur();
      return;
    }
    if (lightbox?.classList.contains("open")) {
      if (e.key === "Escape") lightbox.classList.remove("open");
      return;
    }
    if (e.key === "g" || e.key === "G") { ov?.classList.toggle("open"); return; }
    if (e.key === "f" || e.key === "F") { document.getElementById("btn-full")?.click(); return; }
    if (e.key === "Escape") { ov?.classList.remove("open"); return; }
    if (ov?.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") render(current + 1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") render(current - 1);
  });

  // Proof Tabs (Slide 03)
  const tabBtns = Array.from(document.querySelectorAll(".proof-tab"));
  const panes = Array.from(document.querySelectorAll(".proof-pane"));
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      panes.forEach((p) => p.classList.toggle("active", p.id === target));
    });
  });

  // Lightbox Zoom
  document.querySelectorAll("[data-zoom]").forEach((box) => {
    box.addEventListener("click", () => {
      const img = box.querySelector("img");
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.add("open");
      }
    });
  });
  lightbox?.addEventListener("click", () => lightbox.classList.remove("open"));

  // Hidden Alignment Questions Before Price (Slide 10)
  document.querySelectorAll(".hidden-q").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("revealed"));
  });

  // =========================================================
  // MOTOR DE CONVERSA LIVRE INTELIGENTE NO WHATSAPP (SLIDE 08)
  // =========================================================
  const chatBox = document.getElementById("wa-messages");
  const waForm = document.getElementById("wa-form");
  const waInput = document.getElementById("wa-input");
  const btnReset = document.getElementById("wa-reset");

  const fDest = document.getElementById("f-destino");
  const fPer = document.getElementById("f-periodo");
  const fPax = document.getElementById("f-pax");
  const fPref = document.getElementById("f-pref");
  const fStatus = document.getElementById("f-status");

  let state = { destino: null, periodo: null, adultos: null, criancas: null, estilo: null, askedStyle: false };

  function syncCRM() {
    if (fDest) fDest.textContent = state.destino || "Aguardando cliente";
    if (fPer) fPer.textContent = state.periodo || "A definir";
    if (fPax) {
      if (state.adultos || state.criancas) {
        const a = state.adultos ? `${state.adultos} adulto(s)` : "";
        const c = state.criancas ? `${state.criancas}` : "sem crianças";
        fPax.textContent = [a, c].filter(Boolean).join(" · ");
      } else {
        fPax.textContent = "A levantar";
      }
    }
    if (fPref) fPref.textContent = state.estilo || "Em triagem";
    if (fStatus) {
      const ready = Boolean(state.destino && state.periodo && (state.adultos || state.criancas));
      fStatus.textContent = ready ? "Pronta para Maristela emitir" : "Coletando dados";
      fStatus.style.color = ready ? "#15803D" : "#0077B6";
    }
  }

  function addBubble(text, cls) {
    if (!chatBox) return;
    const div = document.createElement("div");
    div.className = `msg ${cls}`;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return div;
  }

  function resetChat() {
    state = { destino: null, periodo: null, adultos: null, criancas: null, estilo: null, askedStyle: false };
    if (chatBox) {
      chatBox.innerHTML = "";
      addBubble("Olá! Aqui é do atendimento da Azul Viagens Matão. Você já tem algum destino ou feriado em mente para cotarmos agora?", "agent");
    }
    syncCRM();
  }

  function parseUserMessage(raw) {
    const t = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const destMap = [
      [/porto seguro/, "Porto Seguro (BA)"],
      [/vila gale|alagoas|maceio|maragogi/, "Vila Galé / Alagoas"],
      [/salvador|copa|fonte nova/, "Salvador · Copa Feminina 2027"],
      [/natal|pipa/, "Natal (RN)"],
      [/gramado|serra gaucha|sul/, "Gramado (RS)"],
      [/orlando|disney|eua|miami/, "Orlando / EUA"],
      [/europa|paris|italia|roma|portugal|lisboa/, "Europa"],
      [/cruzeiro|navio|msc|costa/, "Cruzeiro Marítimo"],
      [/cancun|caribe|punta cana/, "Caribe / All-Inclusive"],
      [/nordeste|praia|resort/, "Nordeste / Resort"]
    ];
    for (const [rx, label] of destMap) {
      if (rx.test(t)) { state.destino = label; break; }
    }

    const months = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro", "carnaval", "reveillon", "feriado", "ferias"];
    for (const m of months) {
      if (t.includes(m)) {
        state.periodo = m.charAt(0).toUpperCase() + m.slice(1);
        break;
      }
    }

    const adMatch = t.match(/(\d+)\s*adulto/);
    if (adMatch) state.adultos = Number(adMatch[1]);
    else if (/\beu e (meu|minha) (marido|esposa|mulher|namorad)|casal|\b2\s*pessoas/.test(t)) state.adultos = 2;
    else if (/\b4\s*(amigas|amigos|pessoas)/.test(t)) state.adultos = 4;

    const childAgeMatch = t.match(/crianca[^0-9]*(\d+)\s*ano|filh[oa][^0-9]*(\d+)\s*ano|(\d+)\s*anos/);
    const childCountMatch = t.match(/(\d+)\s*(crianca|filh)/);
    if (childAgeMatch) {
      const age = childAgeMatch[1] || childAgeMatch[2] || childAgeMatch[3];
      state.criancas = `${childCountMatch ? childCountMatch[1] : 1} criança (${age} anos)`;
    } else if (/sem crianca|nao vai crianca|so adulto|so nos dois/.test(t)) {
      state.criancas = "Sem crianças";
    } else if (childCountMatch) {
      state.criancas = `${childCountMatch[1]} criança (confirmar idade)`;
    }

    if (/all\s*inclusive|tudo incluso|resort/.test(t)) state.estilo = "Resort All-Inclusive";
    else if (/cafe|econom|simples|pousada/.test(t)) state.estilo = "Hotel com café / Pousada";
    else if (/lua de mel|romantic/.test(t)) state.estilo = "Roteiro Lua de Mel";
  }

  function buildReply(raw) {
    const t = raw.toLowerCase();
    const bubbles = [];

    if (!state.destino && (t.includes("quanto") || t.includes("valor") || t.includes("preco"))) {
      bubbles.push("Os valores mudam bastante conforme a época e o hotel, mas conseguimos parcelar tudo em até 10x sem juros.");
      bubbles.push("Pra eu te passar uma faixa real aqui em minutos: qual destino você tá pensando em olhar primeiro?");
      return bubbles;
    }

    if (!state.destino) {
      bubbles.push("Perfeito. Fazemos pacotes completos com aéreo Azul, hospedagem, traslado e seguro viagem.");
      bubbles.push("Qual lugar ou época você quer simular primeiro pra gente ver as melhores tarifas?");
      return bubbles;
    }

    if (!state.periodo) {
      bubbles.push(`Ótima escolha, ${state.destino} está com opções muito boas nas saídas pela Azul.`);
      bubbles.push("Pra qual mês ou feriado você quer que eu separe a cotação, e quantos adultos vão na viagem?");
      return bubbles;
    }

    if (!state.adultos) {
      bubbles.push(`Anotado: ${state.destino} para ${state.periodo}.`);
      bubbles.push("Quantos adultos vão viajar nessa reserva, e tem alguma criança junto? (Se tiver, a idade exata faz diferença na gratuidade do hotel.)");
      return bubbles;
    }

    if (!state.criancas) {
      bubbles.push("Certo, já anotei os adultos e as datas.");
      bubbles.push("Vai alguma criança junto na viagem? Pergunto porque na Azul vários hotéis dão gratuidade ou tarifa reduzida conforme a idade exata.");
      return bubbles;
    }

    if (!state.estilo && !state.askedStyle) {
      state.askedStyle = true;
      bubbles.push(`Perfeito. Com ${state.criancas.includes("anos") ? "a idade informada" : "esses dados"}, já dá pra aplicar certinho a regra de tarifa dos hotéis.`);
      bubbles.push("Vocês preferem resort All-Inclusive pé na areia ou hotel bem localizado só com café da manhã? Normalmente nessa época os pacotes saem na faixa de 10x de R$ 480 a R$ 790 por adulto.");
      return bubbles;
    }

    bubbles.push(`Show, já deixei sua ficha completa pronta aqui com ${state.destino} em ${state.periodo} (${state.adultos} adultos · ${state.criancas}${state.estilo ? " · " + state.estilo : ""}).`);
    bubbles.push("Acabei de passar exatamente esses dados pra Maristela emitir os voos e comparar os hotéis disponíveis pra te enviar a cotação oficial agora.");
    return bubbles;
  }

  function handleSend(text) {
    const clean = text.trim();
    if (!clean) return;
    addBubble(clean, "user");
    parseUserMessage(clean);
    syncCRM();

    const typingEl = addBubble("Azul Viagens digitando...", "typing");
    setTimeout(() => {
      typingEl?.remove();
      const replies = buildReply(clean);
      replies.forEach((msg, i) => {
        setTimeout(() => addBubble(msg, "agent"), i * 420);
      });
    }, 520);
  }

  waForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!waInput) return;
    const val = waInput.value;
    waInput.value = "";
    handleSend(val);
  });

  document.querySelectorAll(".wa-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleSend(btn.getAttribute("data-prompt") || btn.textContent);
    });
  });

  btnReset?.addEventListener("click", resetChat);

  resetChat();
  render(0);
})();
