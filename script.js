 let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

// Save to localStorage
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add transaction
function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;

    if (!desc || !amount) {
        alert("Enter details");
        return;
    }

    transactions.push({
        id: Date.now(),
        desc,
        amount: Number(amount),
        type
    });

    saveData();
    renderTransactions();
    updateTotals();
    updateChart();

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveData();
    renderTransactions();
    updateTotals();
    updateChart();
}

// Render transactions
function renderTransactions() {
    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    let filter = document.getElementById("filter").value;

    let filtered = transactions.filter(t =>
        filter === "All" || t.type === filter
    );

    filtered.forEach(t => {
        let li = document.createElement("li");
        li.className = t.type === "Income" ? "income" : "expense";

        li.innerHTML = `
            ${t.desc} - ₹${t.amount}
            <button class="delete" onclick="deleteTransaction(${t.id})">X</button>
        `;

        list.appendChild(li);
    });
}

// Totals calculation
function updateTotals() {
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        if (t.type === "Income") income += t.amount;
        else expense += t.amount;
    });

    document.getElementById("income").textContent = income;
    document.getElementById("expense").textContent = expense;
    document.getElementById("balance").textContent = income - expense;
}

// Chart visualization
function updateChart() {
    let income = transactions
        .filter(t => t.type === "Income")
        .reduce((sum, t) => sum + t.amount, 0);

    let expense = transactions
        .filter(t => t.type === "Expense")
        .reduce((sum, t) => sum + t.amount, 0);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

// Initial load
renderTransactions();
updateTotals();
updateChart();
