import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { productService } from '@/services/product.service'

export function useGetProducts() {
	const { data: products, isLoading } = useQuery({
		queryKey: ['get products for dashboard'],
		queryFn: () => productService.getAll()
	})

	return useMemo(
		() => ({
			products,
			isLoading
		}),
		[products, isLoading]
	)
}
