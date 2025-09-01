const express = require('express');
const app = express();
const PORT = 8082;

try {
    
app.get("/saudacao/:nome", (req, res) => {
    const nome = req.params.nome;
        const hora = parseInt(req.query.hora);

        let saudacao;

        if (isNaN(hora)){
            return res.status(400).send('Os parâmetros não foram inseridos do jeito esperado, a calculadora não vai funcionar');
        }

        if (hora < 0 || hora > 23) {
            saudacao = `Olá, ${nome}! Informe uma hora válida (0-23).`;
        } else if (hora >= 6 && hora < 12) {
            saudacao = `Bom dia, ${nome}!`;
        } else if (hora >= 12 && hora < 18) {
            saudacao = `Boa tarde, ${nome}!`;
        } else {
            saudacao = `Boa noite, ${nome}!`;
        }

        res.send(saudacao);
})

} catch (error) {
    console.error(`Erro ao fazer a operação: ${error}`);
    res.status(500).send("Erro ao processar a requisição!");
}


app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
});