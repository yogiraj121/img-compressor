const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const ConnectDB = require('./db');
const upload = require('./multer');

ConnectDB();

app.use('/public', express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use('/blogs', require('./routes/blogRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

app.listen(port, () => console.log(`🚀 Server running at http://localhost:${port}`));
