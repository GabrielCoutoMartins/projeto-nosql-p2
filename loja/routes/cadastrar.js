const express = require("express")
const router = express.Router()
const Cliente = require("../models/Cliente")
const Produto = require("../models/Produto")

router.post("/", (req, res, next) => {
	const usuario = req.cliente

	Cliente.create(req.body, (err,cliente) => {
		if (err) {
			res.json({
				resultado: "falha",
				erro: err
			})
			return
		}

		Produto.find(null, (err, itens) => {
		if(err)
			return

		const data ={
			usuario: usuario,
			itens: itens
		}
	
		res.render("produtos", data)
		})

		//res.json({
		//	resultado: "sucesso",
		//	cliente: cliente
		//})
	})
})

module.exports = router