const showPass = document.getElementById("showPass");

const password = document.getElementById("password");

showPass.addEventListener("change", () => {

    password.type =
    password.type === "password"
    ? "text"
    : "password";

});

document.getElementById("login-form")
.addEventListener("submit", (e) => {

    e.preventDefault();

    const email =
    document.getElementById("email").value;

    const pass =
    document.getElementById("password").value;

    // GET SAVED USER

    const savedEmail =
    localStorage.getItem("userEmail");

    const savedPassword =
    localStorage.getItem("userPassword");

    // LOGIN CHECK

    if(email === savedEmail &&
       pass === savedPassword){

        sessionStorage.setItem("loggedIn", "true");

        window.location.href = "product.html";

    }else{

        document.getElementById("error-message")
        .style.display = "block";

    }

});