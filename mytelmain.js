console.log("Figma HTML Web Kodlar saytiga xush kelibsiz!");

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
card.addEventListener("click", () => {
alert("Darslarni Telegram kanalimizda ko'ring!");
});
});