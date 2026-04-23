// Initialize balance
let balance = 0;

// Get DOM elements
const balanceDisplay = document.getElementById('balance');
const messageDiv = document.getElementById('message');
const transactionHistory = document.getElementById('transactionHistory');

// Add money buttons
const add500Btn = document.getElementById('add500');
const add1000Btn = document.getElementById('add1000');
const add2000Btn = document.getElementById('add2000');

// Withdraw elements
const withdrawAmountInput = document.getElementById('withdrawAmount');
const withdrawBtn = document.getElementById('withdrawBtn');

// Function to update balance display
function updateBalance() {
    balanceDisplay.textContent = balance;
}

// Function to show messages
function showMessage(type, text) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    // Clear message after 3 seconds
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = 'message';
    }, 3000);
}

// Function to add transaction to history
function addTransaction(type, amount) {
    const li = document.createElement('li');
    const sign = type === 'deposit' ? '+' : '-';
    const className = type === 'deposit' ? 'deposit' : 'withdrawal';
    li.textContent = `${sign}₹${amount} ${type === 'deposit' ? 'added' : 'withdrawn'}`;
    li.className = className;
    transactionHistory.appendChild(li);
    // Scroll to bottom
    transactionHistory.scrollTop = transactionHistory.scrollHeight;
}

// Event listeners for add money buttons
add500Btn.addEventListener('click', () => {
    balance += 500;
    updateBalance();
    showMessage('success', '₹500 Added Successfully');
    addTransaction('deposit', 500);
});

add1000Btn.addEventListener('click', () => {
    balance += 1000;
    updateBalance();
    showMessage('success', '₹1000 Added Successfully');
    addTransaction('deposit', 1000);
});

add2000Btn.addEventListener('click', () => {
    balance += 2000;
    updateBalance();
    showMessage('success', '₹2000 Added Successfully');
    addTransaction('deposit', 2000);
});

// Event listener for withdraw button
withdrawBtn.addEventListener('click', () => {
    const amount = parseFloat(withdrawAmountInput.value);
    if (isNaN(amount) || amount <= 0) {
        showMessage('error', 'Please enter a valid amount');
        return;
    }
    if (amount > balance) {
        showMessage('error', 'Insufficient Balance');
        return;
    }
    balance -= amount;
    updateBalance();
    showMessage('success', `₹${amount} Withdrawn Successfully`);
    addTransaction('withdrawal', amount);
    withdrawAmountInput.value = '';
});