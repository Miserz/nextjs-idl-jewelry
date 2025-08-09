export interface ICategory {
	id: string
	createdAt: string
	name: string
	image: string
}

export type ICategoryInput = Pick<ICategory, 'name' | 'image'>
