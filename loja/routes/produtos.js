const express = require('express')
const router = express.Router()
const Produto = require("../models/Produto")
const Cliente = require("../models/Cliente")

router.get("/", (req, res, next) => {
	const usuario = req.Cliente
	if (usuario == null) {
		res.redirect("/")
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

})


module.exports = router