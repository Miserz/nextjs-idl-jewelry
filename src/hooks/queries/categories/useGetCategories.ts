import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { categoryService } from '@/services/category.service'

export function useGetCategories() {
	const { data: categories, isLoading } = useQuery({
		queryKey: ['get categories'],
		queryFn: () => categoryService.getAll()
	})

	return useMemo(
		() => ({
			categories,
			isLoading
		}),
		[categories, isLoading]
	)
}
