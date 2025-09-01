const express = require('express');
const app = express();
const PORT = 8082;

try {

    app.get('/operacao/:tipo', (req, res) => {
        const tipo = req.params.tipo;
        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);
        let resultado;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('Os parâmetros não foram inseridos do jeito esperado, a calculadora não vai funcionar');
        }

        if (tipo === "soma") {
            resultado = numUm + numDois;
            res.send(`O resultado da soma é: ${resultado}`);
        } else if (tipo === "subtracao") {
            resultado = numUm - numDois;
            res.send(`O resultado da subtração é: ${resultado}`);
        } else if (tipo === "multiplicacao") {
            resultado = numUm * numDois;
            res.send(`O resultado da multiplicação é: ${resultado}`);
        } else if (tipo === "divisao") {
            if (numDois === 0) {
                res.status(400).send("Não é possível dividir por zero.");
            } else {
                resultado = numUm / numDois;
                res.send(`O resultado da divisão é: ${resultado}`);
            }
        } else {
            res.status(400).send('Operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
        }
    });


} catch (error) {

    console.error(`Erro ao fazer a operação: ${error}`);
    res.status(500).send("Erro ao processar a requisição!");

}


app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})