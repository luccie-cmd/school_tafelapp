const vanSpanEenheid = document.getElementById("vanEenheid");
const form = document.getElementById("omrekenForm");
const nieuwButton = document.getElementById("nieuwButton");

function onClick(submitName) {
    console.log(submitName);
    vanSpanEenheid.innerHTML = "km<sup>2</sup>";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    onClick(event.submitter.id);
});
nieuwButton.addEventListener("click", () => {
    onClick("nieuwButton");
});