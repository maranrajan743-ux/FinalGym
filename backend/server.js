console.log("SERVER STARTED");
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Gym Backend Running Successfully 🔥');
});

app.post('/contact', (req, res) => {

    console.log(req.body);

    res.json({
        message: 'Contact Form Submitted Successfully'
    });

});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
app.get('/', (req, res) => {

    console.log("Request received");

    res.send('Gym Backend Running Successfully 🔥');

});