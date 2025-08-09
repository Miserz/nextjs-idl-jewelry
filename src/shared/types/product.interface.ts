import { ICategory } from './category.interface'
import { IMaterial } from './material.interface'

export interface IProduct {
	id: string
	name: string
	description: string
	price: number
	discount: number
	badge?: 'NEW' | 'HOT'
	images: string[]
	stock: number
	category: ICategory
	materials: IMaterial[]
	createdAt: string
}

export interface IProductInput
	extends Omit<
		IProduct,
		'id' | 'category' | 'materials' | 'price' | 'discount' | 'stock' | 'createdAt'
	> {
	categoryId: string
	materials: string[]
	price?: number
	discount?: number
	stock?: number
}
