const vanLeftSpanEenheid = document.getElementById("vanEenheid");
const vanRightSpanEenheid = document.getElementById("naarEenheid");
const vanInput = document.getElementById("vanInput");
const naarInput = document.getElementById("naarInput");
const form = document.getElementById("omrekenForm");
const nieuwButton = document.getElementById("nieuwButton");
const lengteSelector = document.getElementById("dimensieSelect");
const omrekenResultaat = document.getElementById("omrekenResultaat");

const eenHeden = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
const maxValue = 100;

let linkerEenheid;
let rechterEenheid;
let correctValue;

function setLeftRightEenheid(vanValue) {
    const dim = lengteSelector.selectedIndex + 1;
    const macht = dim > 1 ? `<sup>${dim}</sup>` : "";
    vanLeftSpanEenheid.innerHTML = `${eenHeden[linkerEenheid]}${macht}`;
    vanRightSpanEenheid.innerHTML = `${eenHeden[rechterEenheid]}${macht}`;
    vanInput.value = vanValue;
    naarInput.value = "";
    omrekenResultaat.innerHTML = "";
    const dimension = lengteSelector.selectedIndex + 1;
    correctValue = Number((Number(vanValue) * Math.pow(10, (linkerEenheid - rechterEenheid) * dimension)).toFixed(18));
}

function generateNewValues() {
    linkerEenheid = Math.floor(Math.random() * eenHeden.length);
    rechterEenheid = Math.floor(Math.random() * eenHeden.length);
    return (Math.random() * maxValue).toFixed(2);
}

function onClick(submitName) {
    if (submitName == "nieuwButton") {
        const vanVal = generateNewValues();
        setLeftRightEenheid(vanVal);
    } else if (submitName == "checkButton") {
        const userInput = Number(naarInput.value);
        // console.log("Correct: ", correctValue, typeof (correctValue), "Given: ", userInput, typeof (userInput));
        if (correctValue * 1 !== correctValue * 1) {
            return;
        }
        if (userInput * 1 !== userInput * 1) {
            console.error("ANSWER BETTER\n");
            return;
        }
        let result = "";
        let vanVal = vanInput.value;
        if (correctValue === userInput) {
            result = "<h1>Helemaal correct!</h1>";
            vanVal = generateNewValues();
        } else {
            result = "<h1>Nog niet juist</h1>";
        }
        omrekenResultaat.innerHTML = result;
        setTimeout(setLeftRightEenheid, 2000, vanVal);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    onClick(event.submitter.id);
});
nieuwButton.addEventListener("click", () => {
    onClick("nieuwButton");
});
document.addEventListener('DOMContentLoaded', () => {
    const vanVal = generateNewValues();
    setLeftRightEenheid(vanVal);
});
lengteSelector.addEventListener("change", () => {
    const vanVal = generateNewValues();
    setLeftRightEenheid(vanVal);
})