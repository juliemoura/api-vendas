import { createProductController } from '@/products/infrastructure/http/controllers/create-product.controller'
import { Router } from 'express'

const routes = Router()

routes.get('/', (req, res) => {
  res.status(200).json({ message: 'Olá Dev!' })
})

// Produtos
routes.use('/products', createProductController)

export { routes }
