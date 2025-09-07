function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function hideSidebar() {
  document.querySelector(".add-box").style.display = "none";
}

function closeAd() {
  document.getElementById("popupAd").style.display = "none";
}

function toggleReadMore(button) {
  const moreText = button.previousElementSibling; // jo "more-text" span hai
  if (moreText.style.display === "none" || moreText.style.display === "") {
    moreText.style.display = "inline";
    button.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    button.textContent = "Read More";
  }
}