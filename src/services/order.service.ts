import { axiosWithAuth } from '@/api/api.interceptors'

import { API_URL } from '@/config/api.config'

import { IPaymentResponse, OrderStatus } from '@/shared/types/order.interface'

type Data = {
	status?: OrderStatus
	items: {
		quantity: number
		price: number
		productId: string
	}[]
}

class OrderService {
	async place(data: Data) {
		return axiosWithAuth<IPaymentResponse>({
			url: API_URL.orders('/place'),
			method: 'POST',
			data
		})
	}
}

export const orderService = new OrderService()
