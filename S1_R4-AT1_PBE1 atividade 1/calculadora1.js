const express = require('express');
const app = express();
const PORT = 8082;


try {

    app.get("/operacoes/:numUm/:numDois/resultado", (req, res)=>{
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    const resultado = numUm + numDois;
    res.send(`Aqui está o resultado de sua soma: ${resultado}`);
    
});

app.get("/operacoes/:numUm/:numDois/:subtracao", (req, res)=>{
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    const resultado = numUm - numDois;
    res.send(`Aqui está o resultado de sua subtração: ${resultado}`);
});

app.get("/operacoes/:numUm/:numDois/:multiplicacao", (req, res)=>{
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    const resultado = numUm * numDois;
    res.send(`Aqui está o resultado de sua multiplicação: ${resultado}`);
});

app.get("/operacoes/:numUm/:numDois/:divisao"), (req, res)=>{
    const numUm = parseFloat(req.params.numUm);
    const numDois = parseFloat(req.params.numDois);
    if (numDois === 0) {
        res.send("Divisão por zero não é permitida.");
    } else {
        const resultado = numUm / numDois;
        res.send(`Aqui está o resultado de sua divisão: ${resultado}`);
    }
}
    
} catch (error) {

    console.error(`Erro ao fazer a adição: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    
}



app.listen(PORT, ()=>{
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})