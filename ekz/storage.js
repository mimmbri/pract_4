const STORAGE_KEY = 'weatherData';

function getRecords() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function addRecord(record) {
    const records = getRecords();
    records.push(record);
    saveRecords(records);
}

function deleteRecord(index) {
    const records = getRecords();
    if (index >= 0 && index < records.length) {
        records.splice(index, 1);
        saveRecords(records);
        renderTable();
    }
}