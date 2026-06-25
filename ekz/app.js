const form = document.getElementById('weatherForm');
const dateInput = document.getElementById('date');
const temperatureInput = document.getElementById('temperature');
const conditionInput = document.getElementById('condition');
const tbody = document.getElementById('tableBody');

function setTodayDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
}

function renderTable() {
    const records = getRecords();
    tbody.innerHTML = '';

    if (records.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 4;
        cell.textContent = 'Нет записей';
        cell.style.textAlign = 'center';
        cell.style.color = '#999';
        cell.style.padding = '30px 0';
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    records.forEach((record, index) => {
        const row = document.createElement('tr');

        const dateCell = document.createElement('td');
        dateCell.textContent = record.date || '—';
        row.appendChild(dateCell);

        const tempCell = document.createElement('td');
        tempCell.textContent = record.temperature !== undefined ? record.temperature + '°C' : '—';
        row.appendChild(tempCell);

        const conditionCell = document.createElement('td');
        conditionCell.textContent = record.condition || '—';
        row.appendChild(conditionCell);

        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteRecord(index));
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const date = dateInput.value.trim();
    const temperature = parseFloat(temperatureInput.value.trim());
    const condition = conditionInput.value.trim();

    if (!date || isNaN(temperature) || !condition) {
        alert('Заполните все поля');
        return;
    }

    addRecord({ date, temperature, condition });
    renderTable();

    temperatureInput.value = '';
    conditionInput.value = '';
});

document.addEventListener('DOMContentLoaded', () => {
    setTodayDate();
    renderTable();
});