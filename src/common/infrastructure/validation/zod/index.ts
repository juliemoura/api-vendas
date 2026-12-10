import { AppError } from '@/common/domain/errors/app-error'

export function dataValidation(schema: any, data: any) {
  const validatedData = schema.safeParse(data)

  if (validatedData.success === false) {
    console.error('Invalid data', validatedData.error)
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
}
