const express = require("express");

const app = express();
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");;
});

app.get("/discos", (req, res) => {
    res.send("Página de discos");
});
app.get("/api/mensagem", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando!");
});

