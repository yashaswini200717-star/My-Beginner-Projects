
// =====================================
// FINTRACK - EXPENSE TRACKER
// =====================================

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("fintrack_transactions")
) || [];

// Currency formatter
function formatMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Display current date
document.getElementById("current-date").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "fintrack_transactions",
        JSON.stringify(transactions)
    );
}

// =====================================
// ADD TRANSACTION
// =====================================

document.getElementById("transaction-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const description =
        document.getElementById("description").value.trim();

    const amount =
        Number(document.getElementById("amount").value);

    const category =
        document.getElementById("category").value;

    const type =
        document.getElementById("type").value;

    if (
        !description ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !category
    ) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description,
        amount,
        category,
        type
    };

    transactions.push(transaction);

    saveTransactions();
    renderTransactions();

    this.reset();
});

// =====================================
// DELETE TRANSACTION
// =====================================

function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    renderTransactions();
}

// =====================================
// DISPLAY TRANSACTIONS
// =====================================

function renderTransactions() {

    const list =
        document.getElementById("transaction-list");

    list.innerHTML = "";

    transactions.slice().reverse().forEach(transaction => {

        const row = document.createElement("tr");

        const description = document.createElement("td");
        description.textContent = transaction.description;

        const category = document.createElement("td");
        category.textContent = transaction.category;

        const type = document.createElement("td");
        type.textContent =
            transaction.type === "income" ? "Income" : "Expense";

        const amount = document.createElement("td");

        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatMoney(transaction.amount);

        amount.className =
            transaction.type === "income"
                ? "income-text"
                : "expense-text";

        const action = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        action.appendChild(deleteButton);

        row.append(
            description,
            category,
            type,
            amount,
            action
        );

        list.appendChild(row);
    });

    updateDashboard();
    updateChart();
}

// =====================================
// UPDATE DASHBOARD
// =====================================

function updateDashboard() {

    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }

    });

    const balance = totalIncome - totalExpenses;

    document.getElementById("balance").textContent =
        formatMoney(balance);

    document.getElementById("income").textContent =
        formatMoney(totalIncome);

    document.getElementById("expenses").textContent =
        formatMoney(totalExpenses);
}

// =====================================
// EXPENSE ANALYTICS
// =====================================

let expenseChart = null;

function updateChart() {

    const categoryTotals = {};

    transactions.forEach(transaction => {

        if (transaction.type === "expense") {

            categoryTotals[transaction.category] =
                (categoryTotals[transaction.category] || 0) +
                transaction.amount;

        }

    });

    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    const canvas =
        document.getElementById("expense-chart");

    if (expenseChart) {
        expenseChart.destroy();
    }

    if (labels.length === 0) {
        return;
    }

    expenseChart = new Chart(canvas, {

        type: "doughnut",

        data: {
            labels: labels,

            datasets: [{
                label: "Expenses",
                data: values,
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    position: "bottom"
                },

                title: {
                    display: true,
                    text: "Expenses by Category"
                }
            }
        }

    });
}

// =====================================
// INITIALIZE APPLICATION
// =====================================

renderTransactions();
