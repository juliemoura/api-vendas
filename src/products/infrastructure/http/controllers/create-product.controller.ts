import { AppError } from '@/common/domain/errors/app-error'
import { Request, Response } from 'express'
import z from 'zod'
import { ProductsTypeOrmRepository } from '../../typeorm/repositories/products-typeorm.repository'
import { Product } from '../../typeorm/entities/products.entity'
import { dataSource } from '@/common/infrastructure/typeorm'
import { CreateProductUseCase } from '@/products/application/usecases/create-product.usecase'

export async function createProductController(
  request: Request,
  response: Response,
) {
  const createProductBodySchema = z.object({
    name: z.string().min(1, { message: 'Name is required' }),
    price: z.number().min(0, { message: 'Price must be a positive number' }),
    quantity: z
      .number()
      .min(0, { message: 'Quantity must be a positive number' }),
  })

  const validatedData = createProductBodySchema.safeParse(request.body)

  if (validatedData.success === false) {
    console.error('Validation error:', z.treeifyError(validatedData.error))
    throw new AppError(
      `${validatedData.error.issues
        // percorrer o array para extrair o path e a mensagem de cada erro
        .map(error => {
          return `${error.path.join('.')} - ${error.message}`
        })
        .join(', ')}`,
      400,
    )
  }

  const { name, price, quantity } = validatedData.data

  const repository = new ProductsTypeOrmRepository()
  repository.productsRepository = dataSource.getRepository(Product)
  const createProductUseCase = new CreateProductUseCase.UseCase(repository)

  const product = await createProductUseCase.execute({
    name,
    price,
    quantity,
  })
  return response.status(201).json(product)
}
