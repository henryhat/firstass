const transactionForm = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

let transactions = [];

// Add transaction
transactionForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const amount = +document.getElementById("amount").value;

  if (description && amount) {
    const transaction = { id: Date.now(), description, amount };
    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    transactionForm.reset();
  }
});

// Add transaction to DOM
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");
  item.innerHTML = `
    ${transaction.description} <span>${sign}$${Math.abs(transaction.amount)}</span>
    <button onclick="removeTransaction(${transaction.id})">❌</button>
  `;
  item.style.borderLeftColor = transaction.amount < 0 ? "red" : "green";
  transactionList.appendChild(item);
}

// Update balance, income, expense
function updateValues() {
  const amounts = transactions.map((t) => t.amount);
  const balance = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0);
  const expense = amounts
    .filter((a) => a < 0)
    .reduce((acc, item) => acc + Math.abs(item), 0);

  balanceEl.innerText = `$${balance}`;
  incomeEl.innerText = `$${income}`;
  expenseEl.innerText = `$${expense}`;
}

// Remove transaction
function removeTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  init();
}

// Initialize
function init() {
  transactionList.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}
init();

