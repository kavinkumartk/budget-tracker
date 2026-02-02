let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

function addTransaction() {
    const desc = document.getElementById("description").value;
    const amt = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (desc === "" || amt <= 0) return alert("Enter valid data");

    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: type
    };

    transactions.push(transaction);
    updateStorage();
    renderTransactions();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateStorage();
    renderTransactions();
}

function renderTransactions() {
    const list = document.getElementById("transactions");
    const filter = document.getElementById("filter").value;
    list.innerHTML = "";

    let income = 0, expense = 0;

    transactions.forEach(t => {
        if (filter !== "all" && t.type !== filter) return;

        const li = document.createElement("li");
        li.className = `transaction ${t.type}`;
        li.innerHTML = `
            ${t.description} - ₹${t.amount}
            <span class="delete" onclick="deleteTransaction(${t.id})">X</span>
        `;
        list.appendChild(li);

        t.type === "income" ? income += t.amount : expense += t.amount;
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    updateChart(income, expense);
}

function updateStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateChart(income, expense) {
    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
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

renderTransactions();
