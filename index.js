function calculateMoney() {
    const robux = document.getElementById('robuxInput').value;
    const resultBox = document.getElementById('resultBox');
    const usdResult = document.getElementById('usdResult');
    const inrResult = document.getElementById('inrResult');

    if (robux <= 0 || robux === "") {
        alert("Please enter a valid number of Robux!");
        return;
    }

    // Current official Roblox DevEx rate is $0.0035 per Robux
    const usd = (robux * 0.0035).toFixed(2);
    // Approximate conversion to INR (1 USD ≈ 84 INR)
    const inr = Math.round(usd * 84).toLocaleString('en-IN');

    usdResult.innerText = `$${usd} USD`;
    inrResult.innerText = `Approx ₹${inr} INR`;
    resultBox.style.display = "block";
}
