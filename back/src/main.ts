import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Allow frontend to call the backend
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  })

  // Validate incoming data automatically
  app.useGlobalPipes(new ValidationPipe())

  await app.listen(3000)
  console.log('Backend running on http://localhost:3000')
}

bootstrap()