const express = require("express")
const router = express.Router()
const Produto = require("../models/Produto")

router.post("/", (req, res, next) => {
	Produto.create(req.body, (err,produto) => {
		if (err) {
			res.json({
				resultado: "falha",
				erro: err
			})
			return
		}
		res.json({
			resultado: "sucesso",
			produto: produto
		})
	})
})

module.exports = router