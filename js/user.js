let userInfo = document.querySelector("#user-info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")
let logOutBtn = document.querySelector("#logout")

if (localStorage.getItem("email") && localStorage.getItem("password")) {
    links.remove()
    userInfo.style.display = "flex"
    userData.innerHTML = localStorage.getItem("fristName") + " , Hello"
}
logOutBtn.addEventListener("click", function () {
    localStorage.clear()
    window.location = "login.html"
})

