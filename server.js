const fs = require('node:fs');
const path = require('node:path');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, "index.html"));
});

app.get('/contact-me', (req, res) => {
    res.status(200).sendFile(path.join(__dirname, 'contact-me.html'));
});

app.get('/about', (req, res) => {
    res.status(200).sendFile( path.join(__dirname, 'about.html'));
});

app.use((req, res) => {
    res.status(404).sendFile( path.join(__dirname, '404.html'));
});

app.listen(8080);