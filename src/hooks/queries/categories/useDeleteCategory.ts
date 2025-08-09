import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { categoryService } from '@/services/category.service'

export function useDeleteCategory() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: deleteCategory, isPending: isLoadingDelete } = useMutation({
		mutationKey: ['delete category'],
		mutationFn: (categoryId: string) => categoryService.delete(categoryId),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get categories for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Категория успешно удалена',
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
			deleteCategory,
			isLoadingDelete
		}),
		[deleteCategory, isLoadingDelete]
	)
}
