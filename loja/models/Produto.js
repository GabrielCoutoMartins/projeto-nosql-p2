const mongoose = require("mongoose")

const Produto = new mongoose.Schema({
	nome: {type:String, default:""},
	descricao: {type:String, default:""},
	preco: {type:Number, default:""},
	timestamp: {type:Date, default:Date.now}
})

module.exports = mongoose.model("Produto", Produto)