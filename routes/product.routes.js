const express = require('express')
const product = require("../model/product.model.js")
const router = express.Router()
const {GetProduct,GetProducts,CreateProduct, DeleteProduct, UpdateProduct} = require('../controllers/product.controller.js')


router.get('/',GetProduct)

router.get('/:id',GetProducts)

router.post('/', CreateProduct)
//update product

router.put('/:id', UpdateProduct)

//delete product

router.delete('/:id', DeleteProduct)




module.exports = router