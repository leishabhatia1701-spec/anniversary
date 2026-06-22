const btn = document.getElementById("loveBtn");
const msg = document.getElementById("hiddenMsg");

btn.addEventListener("click", () => {
    msg.style.display = "block";
});

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);

function checkPassword(){

    const password =
        document.getElementById("passwordInput").value;

    const secretContent =
        document.getElementById("secretContent");

    const wrongPassword =
        document.getElementById("wrongPassword");

    if(password === "forever"){

        secretContent.style.display = "block";
        wrongPassword.textContent = "";

    } else {

        wrongPassword.textContent =
            "Wrong password! Try again ❤️";
    }
}