const express = require('express');
const app = express();
const PORT = 8082;

app.get("/calculadora", (req, res)=>{

    try {

        const { operacoes, numUm, numDois } = req.query; //parametros para serem exibidos as operações

        const n1 = parseFloat(numUm);
        const n2 = parseFloat(numDois);// criei duas constantes para o numero um e numero dois, para conseguir fazer o programa
        let resultado; // criei essa variavel, para exibir o resultado da operação
        let mensagem;// variavel para mostar o resultado pro usuário

        
        if (isNaN(numUm) || isNaN(numDois) || n1 == undefined || n2 == undefined || numUm == null|| numDois == null){
            return res.status(400).send("Os paramêtros não foram inseridos do jeito esperado, a calculadora não vai funcionar ");
        } else if (operacoes === "adicao") { // Conta para fazer a adição
            resultado = n1 + n2;
            mensagem = `Olá o resultado da sua soma foi esse: ${resultado}`;
        } else if (operacoes === "subtracao") { // conta para fazer a subtração
            resultado = n1 - n2;
            mensagem = `Olá o resultado da sua subtração foi esse: ${resultado}`;
        } else if (operacoes === "multiplicacao") { // conta para fazer a multiplicação
            resultado = n1 * n2;
            mensagem = `Olá o resultado da sua multiplicação foi esse: ${resultado}`;
        } else if (operacoes === "divisao") { // conta para fazer a divisão
            if (n2 === 0) { // Se a divisão conter um número, o programa não irá funcionar
                return res.status(400).send("A divisão não sera feita quando o número for 0");
            }
            resultado = n1 / n2;
            mensagem = `Olá o resultado da sua divisão foi esse: ${resultado}`;
        }   

        res.status(200).send(mensagem);

    } catch (error) {

        console.error(`Erro ao fazer a adição: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
        
    }

});



app.listen(PORT, ()=>{
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})

