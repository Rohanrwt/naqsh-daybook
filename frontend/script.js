const myForm = document.getElementById("formEl");
const list = document.getElementById("entrieslist");

const daybook = myForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("inputEl").value.trim();
  const date = document.getElementById("dateEl").value.trim();
  const amount = document.getElementById("amountEl").value.trim();

  const li = document.createElement("li");
  li.textContent = `Name: ${name}, Date: ${date}, Amount: ${amount}`;

  list.appendChild(li);
  input.value = "";
});

localStorage.setItem("daybook", JSON.stringify(daybook));
JSON.parse(localStorage.getItem("daybook"));
