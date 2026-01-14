const form = document.getElementById("form")
const firstnameInput = document.getElementById("firstname-input")
const emailInput = document.getElementById("email-input")
const passwordInput = document.getElementById("password-input")
const repeatPasswordInput = document.getElementById("repeat-password-input")
const error_message = document.getElementById("error-message")

form.addEventListener("submit", (e) => {
    let errors = []


    if (firstnameInput) {
        errors = getSignupFormErrors(firstnameInput.value, emailInput.value, passwordInput.value, repeatPasswordInput.value)
    }
    else {
        errors = getLoginFormErrors(emailInput.value, passwordInput.value)
    }

    if (errors.length > 0) {
        // če je kakšen error
        e.preventDefault()
        error_message.innerText = errors.join(".")
    }
})

function getSignupFormErrors(firstname, email, password, repeatPassword) {
    let errors = []

    if (firstname === "" || firstname == null) {
        errors.push("First name is required")
        firstnameInput.parentElement.classList.add("incorrect")
    }

    if (email === "" || email == null) {
        errors.push("Email is required")
        emailInput.parentElement.classList.add("incorrect")
    }

    if (password === "" || password == null) {
        errors.push("Password is required")
        passwordInput.parentElement.classList.add("incorrect")
    } else if (password.length < 8) {
        errors.push("Password must be at least 8 characters long")
        passwordInput.parentElement.classList.add("incorrect")
    }

    if (repeatPassword === "" || repeatPassword == null) {
        errors.push("Repeat Password is required")
        repeatPasswordInput.parentElement.classList.add("incorrect")
    }

    if (password !== repeatPassword) {
        errors.push("Passwords do not match")
        repeatPasswordInput.parentElement.classList.add("incorrect")
    }

    return errors;
}


function getLoginFormErrors(email, password) {
    let errors = []

    if (email === "" || email == null) {
        errors.push("Email is required")
        emailInput.parentElement.classList.add("incorrect")
    }

    if (password === "" || password == null) {
        errors.push("Password is required")
        passwordInput.parentElement.classList.add("incorrect")
    }

    return errors;
}
const allinputs = [firstnameInput, emailInput, passwordInput, repeatPasswordInput].filter(input => input != null)

allinputs.forEach(input => {
    input.addEventListener("input", () => {
        if (input.parentElement.classList.contains("incorrect")) {
            input.parentElement.classList.remove("incorrect")
            error_message.innerText = ""
        }

    })
})