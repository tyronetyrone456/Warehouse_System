function loadData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function addRecord(key, record) {
    const data = loadData(key);
    data.push(record);
    saveData(key, data);
}

function updateRecord(key, index, record) {
    const data = loadData(key);
    data[index] = record;
    saveData(key, data);
}

function deleteRecord(key, index) {
    const data = loadData(key);
    data.splice(index, 1);
    saveData(key, data);
}
