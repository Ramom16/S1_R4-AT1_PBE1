const express = require('express');
const app = express();
const PORT = 8081;


// PATH PARAMENTER
// app.get("/hello/:nome/:idade", (req, res)=>{
//     const {nome, idade} = req.params; // PATH PARAMENTER se captura com params

//     res.send(`<h1>olá ${nome}, você tem ${idade} </h1>`)
// });

// QUERRY PARAMETER
// app.get("/hello", (req, res)=>{
//     const {nome, idade} = req.query;

//     res.send(`<h1>olá ${nome}, você tem ${idade} anos </h1>`)
// })

app.get("/exemplo", (req, res)=>{
    try {
        const {nome, idade} = req.query;

        if (nome == undefined || idade == undefined){
            return res.status(400).send("Os paramêtros nome e idade são obrigatórios!!")
        }
        

        res.status(200).send(`Olá ${nome}, você tem ${idade}`);
    } catch (error) {

        console.error(`Erro ao dizer olá: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    }
})

// Sempre a última linha do código
app.listen(PORT, ()=>{
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
});