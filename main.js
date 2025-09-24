document.addEventListener("DOMContentLoaded", () => {
  // umiilag na button sa index page
  const noBtn = document.getElementById("noBtn");
  if (noBtn) {
    const container = document.querySelector(".container");
    noBtn.addEventListener("mouseenter", () => {
      const containerRect = container.getBoundingClientRect();
      const btnRect = noBtn.getBoundingClientRect();
      let newLeft = Math.random() * (containerRect.width - btnRect.width - 20);
      let newTop = Math.random() * (containerRect.height - btnRect.height - 20);
      noBtn.style.left = newLeft + "px";
      noBtn.style.top = newTop + "px";
    });
  }

  // kiss logic sa choices page
  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn) {
    sendBtn.addEventListener("click", () => {
      const kissInput = document.getElementById("kissInput").value.trim();
      const response = document.getElementById("response");
      const validKisses = ["mwah", "😘", "😚", "😗", "😙"];

      if (validKisses.includes(kissInput)) {
        response.innerText = "shet ang sarap naman po 🤤";
      } else {
        response.innerText = "Hindi pwede yan 😤 Kiss lang ang tanggap!";
      }
    });
  }
});
