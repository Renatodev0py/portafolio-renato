const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    message.textContent = "Completa todos los campos";
    message.style.color = "red";
  } else {
    message.textContent = "Mensaje enviado correctamente";
    message.style.color = "green";
    form.reset();
  }
});
