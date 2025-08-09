'use client'

import { ProductForm } from '@/components/ui/Dashboard/product/ProductForm'

import { useGetCategories } from '@/hooks/queries/categories/useGetCategories'
import { useGetMaterials } from '@/hooks/queries/materials/useGetMaterials'

export function CreateProduct() {
	const { categories } = useGetCategories()
	const { materials } = useGetMaterials()

	return (
		<ProductForm categories={categories || []} materials={materials || []} />
	)
}
