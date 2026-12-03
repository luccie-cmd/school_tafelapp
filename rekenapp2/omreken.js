const vanLeftSpanEenheid = document.getElementById("vanEenheid");
const vanRightSpanEenheid = document.getElementById("naarEenheid");
const vanInput = document.getElementById("vanInput");
const naarInput = document.getElementById("naarInput");
const form = document.getElementById("omrekenForm");
const nieuwButton = document.getElementById("nieuwButton");
const lengteSelector = document.getElementById("dimensieSelect");

const eenHeden = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
const maxValue = 100;

let linkerEenheid;
let rechterEenheid;

function onClick(submitName) {
    if (submitName == "nieuwButton") {
        if (lengteSelector.selectedIndex !== 0) {
            console.error("WE DO NOT SUPPORT IT\n");
            return;
        }
        linkerEenheid = Math.floor(Math.random() * eenHeden.length);
        rechterEenheid = Math.floor(Math.random() * eenHeden.length);
        vanLeftSpanEenheid.innerHTML = eenHeden[linkerEenheid];
        vanRightSpanEenheid.innerHTML = eenHeden[rechterEenheid];
        vanInput.value = (Math.random() * maxValue).toFixed(2);
    } else if (submitName == "checkButton") {
        const correctValue = Number((Number(vanInput.value) * Math.pow(10, linkerEenheid - rechterEenheid)).toFixed(3));
        const userInput = Number(naarInput.value);
        console.log("Correct: ", correctValue, typeof(correctValue), "Given: ", userInput, typeof(userInput));
        if (correctValue * 1 !== correctValue * 1) {
            console.error("CODE BETTER\n");
            return;
        }
        if (userInput * 1 !== userInput * 1) {
            console.error("ANSWER BETTER\n");
            return;
        }
        if (correctValue === userInput) {
            console.log("Yess\n");
        } else {
            console.log("Noooo\n");
        }
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    onClick(event.submitter.id);
});
nieuwButton.addEventListener("click", () => {
    onClick("nieuwButton");
});