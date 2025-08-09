import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { materialService } from '@/services/material.service'

import { IMaterialInput } from '@/shared/types/material.interface'

export function useCreateMaterial() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: createMaterial, isPending: isLoadingCreate } = useMutation({
		mutationKey: ['create material'],
		mutationFn: (data: IMaterialInput) => materialService.create(data),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get materials for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Материал успешно создан',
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
			createMaterial,
			isLoadingCreate
		}),
		[createMaterial, isLoadingCreate]
	)
}
