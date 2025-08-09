import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { materialService } from '@/services/material.service'

import { IMaterialInput } from '@/shared/types/material.interface'

export function useUpdateMaterial() {
	const router = useRouter()

	const params = useParams<{ materialId: string }>()
	const queryClient = useQueryClient()

	const { mutate: updateMaterial, isPending: isLoadingUpdate } = useMutation({
		mutationKey: ['update material'],
		mutationFn: (data: IMaterialInput) =>
			materialService.update(params.materialId, data),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get materials for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Материал успешно обновлен',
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
			updateMaterial,
			isLoadingUpdate
		}),
		[updateMaterial, isLoadingUpdate]
	)
}
