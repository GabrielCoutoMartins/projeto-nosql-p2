const mongoose = require("mongoose")

const Cliente = new mongoose.Schema({
	nome: {type:String, default:""},
	email: {type:String, default:""},
	senha: {type:String, default:""},
	endereco: {type:String, default:""},
	timestamp: {type:Date, default:Date.now}
})


module.exports = mongoose.model("Cliente", Cliente)