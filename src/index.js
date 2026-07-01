const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ 
        status: "Online", 
        message: "Pipeline GitOps funcionando perfectamente!",
        version: "1.0.0"
    });
});

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`Aplicación corriendo en el puerto ${PORT}`);
});
