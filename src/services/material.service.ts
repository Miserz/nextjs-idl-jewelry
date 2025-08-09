import { axiosClassic, axiosWithAuth } from '@/api/api.interceptors'

import { API_URL } from '@/config/api.config'

import { IMaterial, IMaterialInput } from '@/shared/types/material.interface'

class MaterialService {
	async getAll() {
		const { data } = await axiosClassic<IMaterial[]>({
			url: API_URL.materials(),
			method: 'GET'
		})

		return data || []
	}

	async getById(id: string) {
		const { data } = await axiosClassic<IMaterial>({
			url: API_URL.materials(`/by-id/${id}`),
			method: 'GET'
		})

		return data
	}

	async create(data: IMaterialInput) {
		const { data: createdMaterial } = await axiosWithAuth<IMaterial>({
			url: API_URL.materials(),
			method: 'POST',
			data
		})

		return createdMaterial
	}

	async update(id: string, data: IMaterialInput) {
		const { data: updatedMaterial } = await axiosWithAuth<IMaterial>({
			url: API_URL.materials(`/${id}`),
			method: 'PUT',
			data
		})

		return updatedMaterial
	}

	async delete(id: string) {
		const { data: deletedMaterial } = await axiosWithAuth<IMaterial>({
			url: API_URL.materials(`/${id}`),
			method: 'DELETE'
		})

		return deletedMaterial
	}
}

export const materialService = new MaterialService()
