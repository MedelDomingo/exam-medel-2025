// On reload Count the badge

const counterElement = document.getElementById("notif-wrapper");

let count = parseInt(localStorage.getItem("pageReloadCount")) || 0;

count++;

localStorage.setItem("pageReloadCount", count);

counterElement.textContent = count;

// Checking @ symbol on form
document.addEventListener("DOMContentLoaded", function () {
  const myForm = document.getElementById("form-sec");
  myForm.addEventListener("submit", validateEmailOnSubmit);
});

const onClickSubmitHandler = () => {
  // checking password
  const pass = document.getElementById("password").value;
  const confirmPass = document.getElementById("confirm-password").value;
  const messageSpan = document.getElementById("passwordMatchMessage");

  if (password === confirmPassword && password !== "") {
    messageSpan.textContent = "Passwords match!";
    messageSpan.style.color = "green";
    // Optionally, enable a submit button here
  } else if (confirmPassword !== "") {
    messageSpan.textContent = "Passwords do not match!";
    messageSpan.style.color = "red";
    // Optionally, disable a submit button here
  } else {
    messageSpan.textContent = ""; // Clear message if confirmPassword is empty
  }
};

document.getElementById("form-sec").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("form Submitted");
  onClickSubmitHandler();
});
