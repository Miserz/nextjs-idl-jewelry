import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { materialService } from '@/services/material.service'

export function useGetMaterials() {
	const { data: materials, isLoading } = useQuery({
		queryKey: ['get materials for dashboard'],
		queryFn: () => materialService.getAll()
	})

	return useMemo(
		() => ({
			materials,
			isLoading
		}),
		[materials, isLoading]
	)
}
