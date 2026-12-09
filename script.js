// Número de WhatsApp centralizado (somente dígitos, com DDI e DDD)
const WHATSAPP_NUMBER = "5592985218645";

const waLink = (msg) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const icon = (d) =>
  `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span>`;

const I = {
  tooth: '<path d="M9 3C6.500 3 5 5 5 7.500c0 2 1 3.500 1.500 5.500.5 2.500.7 8 2.500 8 1.500 0 1.500-4.500 3-4.500s1.500 4.500 3 4.500c1.800 0 2-5.500 2.500-8 .5-2 1.500-3.500 1.500-5.500C19 5 17.500 3 15 3c-1.500 0-2 .8-3 .8S10.500 3 9 3z"/>',
  sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/><path d="M19 16v4M17 18h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  drop: '<path d="M12 3c3 4 5 6.500 5 9.500a5 5 0 01-10 0C7 9.500 9 7 12 3z"/>',
  braces: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M3 12h18"/>',
  implant: '<path d="M7 4h10v4H7zM9 8l1 11 2 2 2-2 1-11M9.500 12h5M10 16h4"/>',
  clip: '<path d="M9 4h6v3H9zM7 5.500H5V21h14V5.500h-2M9 12h6M9 16h4"/>',
  heart: '<path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 15.200 12 20 12 20z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.500h8M8 12.500h5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  shield: '<path d="M12 3l8 3v6c0 4.500-3.400 7.800-8 9-4.600-1.200-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
};

const services = [
  ["Clínica Geral", "Atendimento odontológico para avaliação e cuidados gerais com a saúde bucal.", "tooth", "Olá! Gostaria de saber mais sobre clínica geral."],
  ["Limpeza e Prevenção", "Cuidados preventivos e orientações para manter a saúde dos dentes e gengivas.", "sparkle", "Olá! Gostaria de saber mais sobre limpeza e prevenção."],
  ["Clareamento Dental", "Procedimentos odontológicos voltados ao clareamento dos dentes, após avaliação profissional.", "sun", "Olá! Gostaria de saber mais sobre clareamento dental."],
  ["Restaurações", "Tratamentos para recuperar dentes comprometidos por cáries ou outros danos.", "plus", "Olá! Gostaria de saber mais sobre restaurações."],
  ["Tratamento de Canal", "Procedimento indicado em situações que envolvem a parte interna do dente, após avaliação.", "drop", "Olá! Gostaria de saber mais sobre tratamento de canal."],
  ["Ortodontia", "Acompanhamento para correção do posicionamento dos dentes e da mordida.", "braces", "Olá! Tenho interesse em conhecer os serviços de ortodontia."],
  ["Implantes Dentários", "Tratamentos para reposição de dentes ausentes, conforme avaliação e indicação profissional.", "implant", "Olá! Gostaria de informações sobre implantes dentários."],
  ["Avaliação Odontológica", "Consulta para avaliar a saúde bucal e orientar possíveis tratamentos.", "clip", "Olá! Gostaria de agendar uma avaliação odontológica."]
];

const perks = [
  ["Atendimento acolhedor", "heart"],
  ["Atenção individualizada", "user"],
  ["Orientações claras", "chat"],
  ["Planejamento de tratamentos", "cal"],
  ["Cuidado com a saúde bucal", "shield"]
];

document.getElementById("servicos").innerHTML = services
  .map(([name, desc, ic, msg]) => `
    <article class="card">
      ${icon(I[ic])}
      <h3>${name}</h3>
      <p>${desc}</p>
      <a class="btn btn--ghost" data-wa="${msg}" href="#" target="_blank" rel="noopener">Tenho interesse</a>
    </article>`).join("");

document.getElementById("perks").innerHTML = perks
  .map(([t, ic]) => `<li>${icon(I[ic])}${t}</li>`).join("");

// Todos os botões de WhatsApp usam o número único acima
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa);
});

// Menu hambúrguer
const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
