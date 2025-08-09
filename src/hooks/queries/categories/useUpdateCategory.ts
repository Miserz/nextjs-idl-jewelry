import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { categoryService } from '@/services/category.service'

import { ICategoryInput } from '@/shared/types/category.interface'

export function useUpdateCategory() {
	const router = useRouter()
	const params = useParams<{ categoryId: string }>()
	const queryClient = useQueryClient()

	const { mutate: updateCategory, isPending: isLoadingUpdate } = useMutation({
		mutationKey: ['update category'],
		mutationFn: (data: ICategoryInput) =>
			categoryService.update(params.categoryId, data),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get categories for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Категория успешно обновлена',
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
			updateCategory,
			isLoadingUpdate
		}),
		[updateCategory, isLoadingUpdate]
	)
}
