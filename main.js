// Variables

const localStorageForm = document.querySelector(".localStorage");
const sessionStorageBtn = document.querySelector(".sessionStorage button");
const modalBtn = document.querySelector(".modal button");
const clearBtn = document.getElementById("clear");
const getJokeBtn = document.querySelector(".joke-container button");
const startCountdown = document.querySelector(".countdown button");
const startTickingBtn = document.getElementById("start-ticking");
const stopTickingBtn = document.getElementById("stop-ticking");

// Event Listeners

localStorageForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const [nameInput, emailInput] = document.querySelectorAll(".localStorage input");

    const user = {
        name: nameInput.value,
        email: emailInput.value
    };

    localStorage.setItem("user", JSON.stringify(user));
});

sessionStorageBtn.addEventListener("click", () => {
    const textarea = document.querySelector(".sessionStorage textarea"); 
    sessionStorage.setItem("note", textarea.value);
});

modalBtn.addEventListener("click", () => {
    let date = new Date(Date.now + 604800);
    date = date.toUTCString();
    document.cookie = `consent=true; expires=${date}`;
    document.querySelector(".cookie-consent").style.display = "none";
});

clearBtn.addEventListener("click", () => {
    localStorage.clear();
    sessionStorage.clear();
    document.cookie = "consent=true; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    console.log("All storage cleared!");
});

getJokeBtn.addEventListener("click", async () => {
    const joke = document.querySelector(".joke");
    try {
        const response = await fetch("https://icanhazdadjoke.com/");
        const data = await response.json();
        joke.innerText = data;
    } catch (error) {
        joke.innerText = "Failed to fetch joke.";
    }
});

startCountdown.addEventListener("click", () => {
    const p = document.querySelector(".countdown p");
    let count = 5;
    
    for (let i = 0; i <= 5; i++) {
        setTimeout(() => {
            p.innerText = count <= 0 ? "Go!" : count;
            count--;
        }, i * 1000);
    }
});

startTickingBtn.addEventListener("click", () => {
    const intervalID = setInterval(() => console.log("Tick"), 1000);

    stopTickingBtn.addEventListener("click", () => clearInterval(intervalID));
});

window.addEventListener("DOMContentLoaded", () => {
    const user = localStorage.getItem("user");
    const note = sessionStorage.getItem("note");
    const modal = document.querySelector(".cookie-consent");

    if (user) {
        console.log(JSON.parse(user));
    }

    if (note !== "") {
        document.querySelector(".sessionStorage textarea").value = note;
    }

    if (cookieExists("consent=true")) {
        modal.style.display = "none";
    }
});

function cookieExists(name) {
    return (document.cookie).match(name);
}