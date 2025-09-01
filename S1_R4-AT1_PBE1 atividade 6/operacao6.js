const express = require('express');
const app = express();
const PORT = 8083;

try {
    
    app.get('/imc', (req, res) => {
        const peso = parseFloat(req.query.peso);
        const altura = parseFloat(req.query.altura)
        

        if (isNaN(peso) || isNaN(altura)) {
            return res.status(400).send('Os parâmetros não foram inseridos do jeito esperado, a calculadora não vai funcionar');
        }

        const resultado = peso / (altura * altura); // equação para calcular o imc do usuário


        let classificacao = ''; // variavel que vai armazenar a classificação do peso do usuário

        if (resultado <= 18.5){
            classificacao = "Abaixo do peso";
        } else if (resultado <= 25){
            classificacao = "Peso normal";
        } else if (resultado <= 29,9){
            classificacao = "Sobrepeso";
        } else if (resultado > 30){
            classificacao = "Obesidade";
        } 

        res.send(`Seu IMC é ${resultado.toFixed(1)} e essa é sua classificação: ${classificacao}`);

       

    })



} catch (error) {

    console.error(`Erro ao fazer a operação: ${error}`);
    res.status(500).send("Erro ao processar a requisição!");
    
}

// ultima linha do codigo

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})