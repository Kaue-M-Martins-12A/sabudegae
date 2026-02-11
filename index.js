require('dotenv').config();
const express = require('express');

const app = express();
const port = process.env.PORT || 3333;
const secret = process.env.SECRET_KEY;

app.get('/', (req, res) => {
    res.json({
        message: 'Bem-vindo à minha API! 🚀',
        status: 'sucesso',
        secretKey: secret ? 'Chave carregada com sucesso!' : 'Nenhuma chave definida',
    });
});

app.listen(port, () => {
    console.log(`O servidor está rodando na porta http://localhost:${port}`);
    console.log(`Secret Key atual: ${secret}`);
});
