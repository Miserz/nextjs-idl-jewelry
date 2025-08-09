import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { statisticsService } from '@/services/statistics.service'

export function useGetStatistics() {
	const { data: main, isLoading: isLoadingMain } = useQuery({
		queryKey: ['get main statistics'],
		queryFn: () => statisticsService.getMain()
	})

	const { data: middle, isLoading: isLoadingMiddle } = useQuery({
		queryKey: ['get middle statistics'],
		queryFn: () => statisticsService.getMiddle()
	})

	return useMemo(
		() => ({
			main,
			middle,
			isLoadingMain,
			isLoadingMiddle
		}),
		[main, middle, isLoadingMain, isLoadingMiddle]
	)
}
