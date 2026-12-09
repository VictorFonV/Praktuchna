const bigImage = document.getElementById("bigImage");

document.querySelector(".thumbs").addEventListener("click", (event) => {
  const thumbnail = event.target.closest(".gallery-thumb");
  if (thumbnail) bigImage.src = thumbnail.src;
});

document.getElementById("wishButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.textContent = button.textContent.includes("До бажаного")
    ? "♥ У бажаному"
    : "♡ До бажаного";
});

document.getElementById("subscribeButton").addEventListener("click", (event) => {
  event.currentTarget.textContent = "Підписано";
});

document.querySelectorAll(".cart-button").forEach((button) => {
  button.addEventListener("click", () => {
    button.textContent = "Додано";
  });
});
