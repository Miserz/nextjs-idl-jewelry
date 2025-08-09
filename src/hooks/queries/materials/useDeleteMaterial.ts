import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { materialService } from '@/services/material.service'

export function useDeleteMaterial() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: deleteMaterial, isPending: isLoadingDelete } = useMutation({
		mutationKey: ['delete material'],
		mutationFn: (materialId: string) => materialService.delete(materialId),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get materials for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Материал успешно удален',
				color: 'success'
			})
			router.push(DASHBOARD_URL.materials())
		},
		onError() {
			addToast({
				title: 'Ошибка',
				description: 'Что-то пошло не так',
				color: 'danger'
			})
		}
	})

	return useMemo(
		() => ({
			deleteMaterial,
			isLoadingDelete
		}),
		[deleteMaterial, isLoadingDelete]
	)
}
