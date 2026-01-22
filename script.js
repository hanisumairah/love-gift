const heart = document.getElementById("heart");
const message = document.getElementById("message");

heart.addEventListener("click", () => {
  // Show the hidden message
  message.style.display = "block";

  // Optional: Change background color slightly when clicked
  document.body.style.backgroundColor = "#f8bbd0";
});
