const modal = document.getElementById("agreementModal");
const btn = document.getElementById("agreementBtn");
const closeBtn = document.querySelector(".close");

btn.onclick = () => {
  modal.style.display = "block";
}

closeBtn.onclick = () => {
  modal.style.display = "none";
}

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
}
