function showWish() {
  const name = document.getElementById("nameInput").value.trim();

  if (name === "") {
    alert("Please enter your name ❤️");
    return;
  }

  document.getElementById("loginBox").style.display = "none";
  document.getElementById("wishPage").style.display = "block";

  document.getElementById("wishText").innerText =
    `🎈 Happy Birthday ${name} 🎉\nAyesha`;
}
