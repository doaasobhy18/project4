let email = document.querySelector("#inputEmail4")
let password = document.querySelector("#inputPassword4")
let loginBtn = document.querySelector(".loginBtn")

let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (email === "" || password === "") {
        alert("Plz Complete Your Data :(")
    }
    else {
        if (getEmail && getEmail.trim() === email.value.trim() && getPassword && getPassword.trim() === password.value.trim()) {
            setTimeout(() => {
                window.location = "index.html";
            }, 500)
        }
        else {
            alert("UserName OR PassWord Wrong :(");
        }
    }
})