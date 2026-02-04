function scrollToSection() {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}

function sendMessage() {
  let name = document.getElementById("name").value;

  if (name === "") {
    alert("Please enter your name 🙏");
  } else {
    alert("Thank you " + name + "! I will contact you soon 😊");
    document.getElementById("name").value = "";
  }
}
