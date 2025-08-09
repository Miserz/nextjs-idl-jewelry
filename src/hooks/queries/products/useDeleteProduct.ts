import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { productService } from '@/services/product.service'

export function useDeleteProduct() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: deleteProduct, isPending: isLoadingDelete } = useMutation({
		mutationKey: ['delete product'],
		mutationFn: (productId: string) => productService.delete(productId),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get products for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Товар успешно удален',
				color: 'success'
			})
			router.push(DASHBOARD_URL.products())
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
			deleteProduct,
			isLoadingDelete
		}),
		[deleteProduct, isLoadingDelete]
	)
}
