```javascript
const STORAGE_KEY = 'mind_money_data_v2';
let appData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    currency: 'IDR',
    themeColor: 'sage',
    darkMode: false,
    wallets: [{ id: 'w1', name: 'Dompet Tunai', balance: 500000 }],
    transactions: []
};

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    renderAll();
}

function formatMoney(amount) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: appData.currency, maximumFractionDigits: 0 }).format(amount);
}

function switchTab(tab) {
    document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');
    if(tab === 'stats') renderStats();
}

function renderAll() {
    document.getElementById('total-balance').textContent = formatMoney(appData.wallets.reduce((a,b)=>a+b.balance,0));
    document.getElementById('wallets-list').innerHTML = appData.wallets.map(w => `
        <div class="min-w-[150px] p-4 rounded-3xl bg-m3-primary text-m3-onPrimary">
            <p class="text-xs opacity-90">${w.name}</p>
            <p class="text-sm font-bold mt-2">${formatMoney(w.balance)}</p>
        </div>
    `).join('');
    
    const wOpt = appData.wallets.map(w => `<option value="${w.id}">${w.name}</option>`).join('');
    document.getElementById('tx-wallet').innerHTML = wOpt;
    document.getElementById('filter-wallet').innerHTML = '<option value="all">Semua</option>' + wOpt;
    lucide.createIcons();
}

function saveTransaction(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('tx-amount').value);
    const type = document.getElementById('tx-type').value;
    const walletId = document.getElementById('tx-wallet').value;
    const w = appData.wallets.find(x => x.id === walletId);
    if(w) w.balance += (type === 'income' ? amount : -amount);
    
    appData.transactions.unshift({
        id: Date.now(), type, amount, walletId,
        note: document.getElementById('tx-note').value || 'Transaksi',
        date: document.getElementById('tx-date').value || new Date().toISOString().split('T')[0]
    });
    closeModals();
    saveData();
}

function saveWallet(e) {
    e.preventDefault();
    appData.wallets.push({
        id: 'w_' + Date.now(),
        name: document.getElementById('wallet-name').value,
        balance: parseFloat(document.getElementById('wallet-balance').value) || 0
    });
    closeModals();
    saveData();
}

function openTransactionModal() { document.getElementById('modal-transaction').style.transform = 'translateY(0)'; }
function openWalletModal() { document.getElementById('modal-wallet').style.transform = 'translateY(0)'; }
function closeModals() {
    document.querySelectorAll('.fixed.bottom-0').forEach(el => el.style.transform = 'translateY(100%)');
}

function backupData() {
    const blob = new Blob([JSON.stringify(appData)], {type: 'json'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'backup_mindmoney.json'; a.click();
}

window.addEventListener('DOMContentLoaded', () => { renderAll(); });
```