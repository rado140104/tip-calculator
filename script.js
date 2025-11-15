// ------------------------------------------------ //
// =============== SELECT ELEMENTS ================= //
// ------------------------------------------------ //

// Inputs
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const customTipInput = document.querySelector(".card__tip-option--custom");

// Tip buttons
const tipButtons = document.querySelectorAll(".card__tip-option--fixed");

// Outputs
const tipAmountOutput = document.querySelector("#tip-amount");
const totalAmountOutput = document.querySelector("#total-amount");

// Other elements
const resetBtn = document.querySelector("#reset");
const errorText = document.querySelector("#error-text");

// Currently selected
let selectedTip = null;


// ------------------------------------------------ //
// =============== EVENT LISTENERS ================ //
// ------------------------------------------------ //

// Click on tip %
tipButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        clearTipSelection();
        selectedTip = parseInt(btn.textContent);
        btn.classList.add("selected-tip-option");
        customTipInput.value = "";
        calculate();
    });
});

// Custom tip input
customTipInput.addEventListener("input", () => {
    clearTipSelection();
    if (customTipInput.value !== "") {
        selectedTip = parseFloat(customTipInput.value);
    } else {
        selectedTip = null;
    }
    calculate();
});

// Bill & people input
billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

// Reset button
resetBtn.addEventListener("click", resetAll);


// ------------------------------------------------ //
// ================= FUNCTIONS ==================== //
// ------------------------------------------------ //

// Main calculator function
function calculate() {

    const bill = parseFloat(billInput.value);
    const people = parseInt(peopleInput.value);

    // Error: zero people
    if (people === 0) {
        showError();
        return;
    } else {
        hideError();
    }

    if (!bill || !people || !selectedTip) {
        clearOutputs();
        return;
    }

    const tipPerPerson = (bill * (selectedTip / 100)) / people;
    const totalPerPerson = (bill / people) + tipPerPerson;

    tipAmountOutput.textContent = "$" + tipPerPerson.toFixed(2);
    totalAmountOutput.textContent = "$" + totalPerPerson.toFixed(2);
}

// Remove highlighting from tip buttons
function clearTipSelection() {
    tipButtons.forEach(btn => btn.classList.remove("selected-tip-option"));
}

// Reset everything
function resetAll() {
    billInput.value = "";
    peopleInput.value = "";
    customTipInput.value = "";
    selectedTip = null;

    clearTipSelection();
    clearOutputs();
    hideError();
}

// Reset output UI
function clearOutputs() {
    tipAmountOutput.textContent = "$0.00";
    totalAmountOutput.textContent = "$0.00";
}

// Error handling
function showError() {
    errorText.classList.remove("hidden");
    peopleInput.classList.add("error");
}

function hideError() {
    errorText.classList.add("hidden");
    peopleInput.classList.remove("error");
}
