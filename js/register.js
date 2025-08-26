let fristName = document.querySelector("#inputFristName")
let lastName = document.querySelector("#inputLastName")
let email = document.querySelector("#inputEmail4")
let password = document.querySelector("#inputPassword4")
let registerBtn = document.querySelector(".registerBtn")

registerBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (fristName === "" || lastName === "" || email === "" || password === "") {
        alert("Plz Complete Your Data :)")
    }
    else {
        localStorage.setItem("fristName", fristName.value);
        localStorage.setItem("lastName", lastName.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);

        alert("Account Creat Sucessfuly :)")

        setTimeout(() => {
            window.location = "login.html"
        }, 500)
    }
})