import { dataSource } from '@/common/infrastructure/typeorm'
import { CreateProductUseCase } from '@/products/application/usecases/create-product.usecase'
import { GetProductUseCase } from '@/products/application/usecases/get-product.usecase'
import { Product } from '@/products/infrastructure/typeorm/entities/products.entity'
import { ProductsTypeOrmRepository } from '@/products/infrastructure/typeorm/repositories/products-typeorm.repository'
import { container } from 'tsyringe'

container.registerSingleton('ProductRepository', ProductsTypeOrmRepository)
container.registerSingleton(
  'CreateProductUseCase',
  CreateProductUseCase.UseCase,
)
container.registerInstance(
  'ProductsDefaultTypeormRepository',
  dataSource.getRepository(Product),
)
container.registerSingleton('GetProductUseCase', GetProductUseCase.UseCase)
