// deposit button
let depositBtn = document.getElementById("add-deposit");

depositBtn.addEventListener("click", function () {

    let amountText = document.getElementById("deposit-amount").value;
    let amount = parseFloat(amountText);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    let prevDeposit = parseFloat(document.getElementById("current-deposit").innerText);
    let totalDeposit = prevDeposit + amount;
    document.getElementById("current-deposit").innerText = totalDeposit;

    let prevBalance = parseFloat(document.getElementById("total-balance").innerText);
    let totalBalance = prevBalance + amount;
    document.getElementById("total-balance").innerText = totalBalance;

    document.getElementById("deposit-amount").value = "";
});


// withdraw button
let withdrawBtn = document.getElementById("withdraw-button");

withdrawBtn.addEventListener("click", function () {

    let amountText = document.getElementById("withdraw-amount").value;
    let amount = parseFloat(amountText);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    let prevBalance = parseFloat(document.getElementById("total-balance").innerText);

    if (amount > prevBalance) {
        alert("Insufficient balance");
        return;
    }

    let prevWithdraw = parseFloat(document.getElementById("current-withdraw").innerText);
    let totalWithdraw = prevWithdraw + amount;
    document.getElementById("current-withdraw").innerText = totalWithdraw;

    let totalBalance = prevBalance - amount;
    document.getElementById("total-balance").innerText = totalBalance;

    document.getElementById("withdraw-amount").value = "";
});