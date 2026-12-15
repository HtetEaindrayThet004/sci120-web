
const field = document.getElementById("celsius");
const button = document.getElementById("convert");
const result = document.getElementById("result");

// Clear the previous result when the input changes.
field.addEventListener("input", function () {
  result.textContent = "Select Convert for the new value.";
});

// Connect the button to the conversion function.
button.addEventListener("click", convert);

function convert() {
  const c = field.valueAsNumber;

  if (!Number.isFinite(c) || c < -100 || c > 100) {
    result.textContent = "Please enter a valid temperature between -100 and 100 °C.";
    return;
  }

  const f = c * 1.8 + 32;
  result.textContent = f.toFixed(1) + " °F";
}
