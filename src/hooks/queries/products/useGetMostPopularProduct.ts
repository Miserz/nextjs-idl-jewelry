import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { productService } from '@/services/product.service'

export function useGetMostPopularProduct() {
	const { data: mostPopularProducts, isLoading: isLoadingMostPopular } =
		useQuery({
			queryKey: ['get most popular products'],
			queryFn: () => productService.getMostPopular()
		})

	return useMemo(
		() => ({
			mostPopularProducts,
			isLoadingMostPopular
		}),
		[mostPopularProducts, isLoadingMostPopular]
	)
}
