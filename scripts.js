const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// Selectors based exactly on your HTML structure
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// 1. Populate dropdowns using countryList (from codes.js)
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        // Set Default selections
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    // Update flag whenever currency is changed
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// 2. Logic to update the flag image
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    if (img) {
        img.src = newSrc;
    }
};

// 3. Main function to fetch data and update the UI
const updateExchangeRate = async () => {
    let amtVal = amountInput.value;

    // Validate input
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amountInput.value = "1";
    }

    const fromCode = fromCurr.value.toLowerCase();
    const toCode = toCurr.value.toLowerCase();
    
    // API URL construction
    const URL = `${BASE_URL}/${fromCode}.json`;

    try {
        msg.innerText = "Getting exchange rate...";
        
        let response = await fetch(URL);
        if (!response.ok) throw new Error("API call failed");

        let data = await response.json();
        let rate = data[fromCode][toCode];

        let finalAmount = (amtVal * rate).toFixed(2);
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
        
    } catch (error) {
        msg.innerText = "Error: Could not fetch live rates.";
        console.error(error);
    }
};

// 4. Event Listeners
btn.addEventListener("click", (evt) => {
    evt.preventDefault(); // Prevents the form from refreshing the page
    updateExchangeRate();
});

// Run on initial page load
window.addEventListener("load", () => {
    updateExchangeRate();
});