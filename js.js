let loginInput = document.querySelector('#login')
let parolInput = document.querySelector('#parol')

let btn = document.querySelector('.btn')

function eye() {
    if (parolInput.type === "password") {
        parolInput.type = "text"
    }
    else {
        parolInput.type = "password"
    }
}
let login = "text"
let parol = "12345"
let notoriParol = document.querySelector('#xax')
btn.addEventListener('click', () => {
    if (loginInput.value === login && parol === parolInput.value) {
        location.href = './second.html'
    }
    else {
        notoriParol.innerHTML = "Login yoki Parol notogri"
    }
})