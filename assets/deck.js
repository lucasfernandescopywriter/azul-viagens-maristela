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

  // Build clickable Overview Map (G)
  if (ovGrid) {
    slides.forEach((s, i) => {
      const title = s.getAttribute("data-title") || `Slide ${i + 1}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ov-item";
      btn.innerHTML = `<span>Slide ${String(i + 1).padStart(2, "0")}</span><strong>${title}</strong>`;
      btn.addEventListener("click", () => {
        render(i);
        ov.classList.remove("open");
      });
      ovGrid.appendChild(btn);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => render(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => render(current + 1));

  document.getElementById("btn-overview")?.addEventListener("click", () => ov.classList.toggle("open"));
  document.getElementById("btn-close-ov")?.addEventListener("click", () => ov.classList.remove("open"));
  document.getElementById("btn-full")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById("btn-pdf")?.addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (lightbox?.classList.contains("open")) {
      if (e.key === "Escape") lightbox.classList.remove("open");
      return;
    }
    if (e.key === "g" || e.key === "G") {
      ov?.classList.toggle("open");
      return;
    }
    if (e.key === "f" || e.key === "F") {
      document.getElementById("btn-full")?.click();
      return;
    }
    if (e.key === "Escape") {
      ov?.classList.remove("open");
      return;
    }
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

  // Lightbox Zoom on Proof Images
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

  // Interactive WhatsApp Demo Simulator (Slide 08)
  const CASES = {
    portoseguro: {
      name: "Juliana Mendes · Porto Seguro (Família)",
      sub: "Triagem completa com regra de criança Azul",
      msgs: [
        { t: "in", txt: "Oi, vi um pacote de vocês para Porto Seguro. Quanto fica em julho?" },
        { t: "out", txt: "Olá Juliana, tudo bem? Aqui é da Azul Viagens Matão. Consigo montar essa simulação certinha pra você agora." },
        { t: "out", txt: "Me passa só 3 detalhes pra eu puxar a melhor tarifa: quantos adultos vão viajar e se vai alguma criança junto?" },
        { t: "in", txt: "Vamos eu, meu marido e nosso filho de 6 anos." },
        { t: "out", txt: "Perfeito. Com 6 anos ele entra na regra especial de tarifa infantil em vários hotéis parceiros da Azul." },
        { t: "out", txt: "Vocês preferem hotel com café da manhã ou resort all inclusive? Nessa faixa de julho costuma sair entre 10x de R$ 580 e R$ 740 por pessoa sem juros." },
        { t: "in", txt: "All inclusive! Pode cotar sim, por volta de 10 de julho." },
        { t: "handoff", txt: "[FICHA PRONTA ENVIADA P/ MARISTELA] Juliana Mendes · Porto Seguro · 2 adultos + 1 criança (6 anos) · Ida ~10/07 · Preferência Resort All Inclusive · Ciente de 10x sem juros." }
      ]
    },
    europa: {
      name: "Roberto Castro · Lua de Mel Europa",
      sub: "Filtrando datas, roteiro e perfil de hotel",
      msgs: [
        { t: "in", txt: "Boa noite, vocês fazem roteiro personalizado pra Paris e Itália?" },
        { t: "out", txt: "Boa noite Roberto. Fazemos sim, inclusive com voos Azul e hotéis escolhidos pelo estilo da viagem." },
        { t: "out", txt: "Vocês estão olhando pra qual mês e quantos dias mais ou menos?" },
        { t: "in", txt: "Setembro, uns 12 a 14 dias. É nossa lua de mel." },
        { t: "out", txt: "Que fase especial. Vou deixar a base pronta com 4 noites em Paris e 8 entre Roma e Florença em hotéis bem localizados." },
        { t: "handoff", txt: "[FICHA PRONTA ENVIADA P/ MARISTELA] Roberto Castro · Lua de Mel Paris + Itália · 12–14 dias em Setembro · Casal · Busca hotéis centrais p/ emissão." }
      ]
    },
    domingo: {
      name: "Aline Pereira · Domingo 20h15",
      sub: "Atendimento fora do horário comercial (loja fechada)",
      msgs: [
        { t: "in", txt: "Oi, tem alguém atendendo agora no domingo? Queria cotar cruzeiro pro Réveillon em 4 amigas." },
        { t: "out", txt: "Oi Aline, aqui é do plantão de cotações da Azul Viagens Matão. Já anotei seu pedido agora pro time abrir amanhã cedo com prioridade." },
        { t: "out", txt: "Pra Maristela já deixar as cabines quádruplas separadas às 10h, você prefere embarque em Santos ou Rio?" },
        { t: "in", txt: "Santos mesmo, cabine externa se tiver!" },
        { t: "handoff", txt: "[LEAD RECUPERADO NO DOMINGO] Aline Pereira · Cruzeiro Réveillon · 4 adultas (cabine quádrupla externa) · Embarque Santos · Pronta p/ fechamento segunda 10h." }
      ]
    }
  };

  const chatBox = document.getElementById("wa-chat-box");
  const waName = document.getElementById("wa-head-name");
  const waSub = document.getElementById("wa-head-sub");
  const caseBtns = Array.from(document.querySelectorAll(".wa-case-btn"));

  function loadCase(key) {
    const data = CASES[key];
    if (!data || !chatBox) return;
    if (waName) waName.textContent = data.name;
    if (waSub) waSub.textContent = data.sub;
    chatBox.innerHTML = data.msgs
      .map((m) => `<div class="msg ${m.t}">${m.txt}</div>`)
      .join("");
  }

  caseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      caseBtns.forEach((b) => b.classList.toggle("active", b === btn));
      loadCase(btn.getAttribute("data-case"));
    });
  });

  // Hidden Alignment Questions Before Price (Slide 10)
  document.querySelectorAll(".hidden-q").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("revealed");
    });
  });

  loadCase("portoseguro");
  render(0);
})();
