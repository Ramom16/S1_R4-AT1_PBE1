const express = require('express');
const app = express();
const PORT = 8082;

try {
    app.get('/ano/:ano', (req, res) => {
        const ano = parseInt(req.params.ano);

        if (isNaN(ano)) {
            return res.status(400).send('Os parâmetros não foram inseridos do jeito esperado, a calculadora não vai funcionar.');
        }

        // Regra para ano bissexto
        const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);

        if (bissexto) {
            res.send(`O ano ${ano} é bissexto`);
        } else {
            res.send(`O ano ${ano} não é bissexto`);
        }
    });
} catch (error) {
    console.error(`Erro ao fazer a operação: ${error}`);
    res.status(500).send("Erro ao processar a requisição!");
}


app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})