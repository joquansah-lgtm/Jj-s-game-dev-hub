const form = document.getElementById("joinForm");

form.addEventListener("submit", function(event) {

event.preventDefault();

const name = document.getElementById("name").value;
const university = document.getElementById("university").value;
const interest = document.getElementById("interest").value;

document.getElementById("message").textContent =
"Welcome " + name + "! Your interest in " +
interest + " at " + university +
" has been received in this demo.";

form.reset();

});

