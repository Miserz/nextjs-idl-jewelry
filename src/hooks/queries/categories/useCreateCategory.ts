import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { categoryService } from '@/services/category.service'

import { ICategoryInput } from '@/shared/types/category.interface'

export function useCreateCategory() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: createCategory, isPending: isLoadingCreate } = useMutation({
		mutationKey: ['create category'],
		mutationFn: (data: ICategoryInput) => categoryService.create(data),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get categories for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Категория успешно создана',
				color: 'success'
			})
			router.push(DASHBOARD_URL.categories())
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
			createCategory,
			isLoadingCreate
		}),
		[createCategory, isLoadingCreate]
	)
}
