
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

let patients = [
    { id: 1, name: 'John Doe', age: 30, address: '123 Main St' },
    { id: 2, name: 'Jane Smith', age: 25, address: '456 Oak Ave' }
];
let nextId = 3;

// Get all patients
app.get('/patients', (req, res) => {
    res.json(patients);
});

// Get a single patient by ID
app.get('/patients/:id', (req, res) => {
    const patient = patients.find(p => p.id === parseInt(req.params.id));
    if (!patient) {
        return res.status(404).send('Patient not found');
    }
    res.json(patient);
});

// Create a new patient
app.post('/patients', (req, res) => {
    const { name, age, address } = req.body;
    if (!name || !age || !address) {
        return res.status(400).send('Name, age, and address are required');
    }
    const newPatient = { id: nextId++, name, age, address };
    patients.push(newPatient);
    res.status(201).json(newPatient);
});

// Update an existing patient
app.put('/patients/:id', (req, res) => {
    const patient = patients.find(p => p.id === parseInt(req.params.id));
    if (!patient) {
        return res.status(404).send('Patient not found');
    }

    const { name, age, address } = req.body;
    if (name) patient.name = name;
    if (age) patient.age = age;
    if (address) patient.address = address;

    res.json(patient);
});

// Delete a patient
app.delete('/patients/:id', (req, res) => {
    const patientIndex = patients.findIndex(p => p.id === parseInt(req.params.id));
    if (patientIndex === -1) {
        return res.status(404).send('Patient not found');
    }
    patients.splice(patientIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Patient API listening at http://localhost:${port}`);
});
