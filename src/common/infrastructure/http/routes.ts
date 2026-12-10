import { Router } from 'express'
import { productsRouter } from '@/products/infrastructure/http/routes/products.route'

const routes = Router()

routes.get('/', (req, res) => {
  res.status(200).json({ message: 'Olá Dev!' })
})

// Produtos
routes.use('/products', productsRouter)

export { routes }
