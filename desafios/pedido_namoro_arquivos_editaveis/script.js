// Edite aqui o comportamento dos botões.

const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const celebration = document.getElementById("celebration");

function moveNoButton() {
  // Mantém o botão dentro da tela.
  const margin = 12;
  const maxX = Math.max(margin, window.innerWidth - noButton.offsetWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - noButton.offsetHeight - margin);

  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);

  noButton.style.position = "fixed";
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
}

// O botão "Não" foge quando o mouse chega perto.
noButton.addEventListener("mouseenter", moveNoButton);

// Também funciona em telas de toque.
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

noButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});

// Ao clicar em "Sim", mostra a declaração e solta corações.
yesButton.addEventListener("click", () => {
  celebration.style.display = "block";
  document.getElementById("buttons").style.display = "none";
  document.querySelector(".question").textContent =
    "Você acabou de deixar meu dia perfeito! 💗";

  for (let i = 0; i < 28; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = ["❤️", "💖", "💕", "💘", "💗"][
        Math.floor(Math.random() * 5)
      ];
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.fontSize = `${18 + Math.random() * 24}px`;

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4200);
    }, i * 90);
  }
});
