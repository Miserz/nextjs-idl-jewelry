'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { ProductForm } from '@/components/ui/Dashboard/product/ProductForm'

import { useGetCategories } from '@/hooks/queries/categories/useGetCategories'
import { useGetMaterials } from '@/hooks/queries/materials/useGetMaterials'

import { productService } from '@/services/product.service'

export function ProductEdit() {
	const params = useParams<{ productId: string }>()

	const { data } = useQuery({
		queryKey: ['get product', params.productId],
		queryFn: () => productService.getById(params.productId)
	})

	const { categories } = useGetCategories()
	const { materials } = useGetMaterials()

	return (
		<ProductForm
			product={data}
			categories={categories || []}
			materials={materials || []}
		/>
	)
}
