import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { MongooseModule } from '@nestjs/mongoose';


@Module({
  imports: [
    ProductsModule, 
    MongooseModule.forRoot(`mongodb+srv://ola:ola1234@cluster0.byklx7z.mongodb.net/?appName=Cluster0`)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
