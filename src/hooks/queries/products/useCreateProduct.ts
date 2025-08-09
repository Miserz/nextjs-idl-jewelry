import { addToast } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { DASHBOARD_URL } from '@/config/url.config'

import { productService } from '@/services/product.service'

import { IProductInput } from '@/shared/types/product.interface'

export function useCreateProduct() {
	const router = useRouter()

	const queryClient = useQueryClient()

	const { mutate: createProduct, isPending: isLoadingCreate } = useMutation({
		mutationKey: ['create product'],
		mutationFn: (data: IProductInput) => productService.create(data),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['get products for dashboard']
			})
			addToast({
				title: 'Успех',
				description: 'Товар успешно создан',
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
			createProduct,
			isLoadingCreate
		}),
		[createProduct, isLoadingCreate]
	)
}
