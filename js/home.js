// Pagina do produto: simulador do terminal, foto/ilustracao do kit e abas de importacao.
(() => {
  const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
  const show = view => all("[data-screen]").forEach(el => el.hidden = el.dataset.screen !== view);
  const lamp = color => { const l = $("#lamp"); l.style.background = color || ""; l.style.boxShadow = color ? `0 0 22px ${color}` : ""; };
  let timers = [];
  all("#scan button").forEach(button => button.addEventListener("click", () => {
    timers.forEach(clearTimeout);
    const { view = "price", name, price } = button.dataset;
    show("loading"); lamp("#2f8cff");
    timers = [setTimeout(() => {
      if (name) { $(".p-name").textContent = name; $(".p-value").textContent = price; }
      show(view); lamp(view === "price" ? "#2ee66b" : view === "notfound" ? "#ff3b3b" : "#2f8cff");
    }, 600), setTimeout(() => { show("idle"); lamp(); }, 7000)];
  }));
  all("#colors button").forEach(button => button.addEventListener("click", () => {
    all("#colors button").forEach(b => b.setAttribute("aria-pressed", b === button));
    $(".price-view").style.background = button.dataset.color;
  }));
  all("[data-kit]").forEach(button => button.addEventListener("click", () => {
    all("[data-kit]").forEach(b => b.setAttribute("aria-pressed", b === button));
    $("#kit-photo").hidden = button.dataset.kit !== "photo";
    $("#kit-art").hidden = button.dataset.kit !== "art";
  }));
  all("[role=tab]").forEach(tab => tab.addEventListener("click", () => all("[role=tab]").forEach(other => {
    other.setAttribute("aria-selected", other === tab);
    document.getElementById(other.getAttribute("aria-controls")).hidden = other !== tab;
  })));
})();
