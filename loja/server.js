const express = require("express")
const path = require("path")
const home = require("./routes/home")
const cadastrar = require("./routes/cadastrar")
const novoproduto = require("./routes/novoproduto")
const incluirproduto = require("./routes/incluirproduto")
const produtos = require("./routes/produtos")
const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost/loja", (err, data) => {
	if (err){
		console.log("Falha na conexão")
		return
	}
	console.log("Conectado ao MongoDB com sucesso")
})

const app = express()
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "hjs")

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(express.static(path.join(__dirname, 'public')))

app.use("/", home)
app.use("/cadastrar", cadastrar)
app.use("/novoproduto", novoproduto)
app.use("/incluirproduto", incluirproduto)
app.use("/produtos", produtos)

app.listen(5000)

console.log("aplicação executando em http://localhost:5000")

