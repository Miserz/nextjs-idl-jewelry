import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { productService } from '@/services/product.service'

export function useGetNewArrivalsProduct() {
	const { data: newArrivalsProducts, isLoading: isLoadingNewArrivals } =
		useQuery({
			queryKey: ['get new arrivals products'],
			queryFn: () => productService.getNewArrivals()
		})

	return useMemo(
		() => ({
			newArrivalsProducts,
			isLoadingNewArrivals
		}),
		[newArrivalsProducts, isLoadingNewArrivals]
	)
}
