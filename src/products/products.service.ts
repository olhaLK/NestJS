import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { Product, ProductDocument } from './schemas/product-schema';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
    constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) {
    }

    async getAll(): Promise<Product[]> {
        return this.productModel.find().exec()
    }

    async getById(id: string): Promise<Product | null> {
        return this.productModel.findById(id).exec();
    }

    async create(productDto: CreateProductDto): Promise<Product> {
        const newProduct = new this.productModel(productDto)
        return newProduct.save()
    }

    async remove(id: string): Promise<Product | null> {
        return this.productModel.findByIdAndDelete(id).exec();
    }

    async update(id: string, productDto: UpdateProductDto): Promise<Product | null> {
        return this.productModel
            .findByIdAndUpdate(id, productDto, { new: true })
            .exec();
    }
    
    // ADDED:
    async count(): Promise<number> {
        return this.productModel.countDocuments().exec();
    }
}