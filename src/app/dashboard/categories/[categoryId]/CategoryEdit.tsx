'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { CategoryForm } from '@/components/ui/Dashboard/category/CategoryForm'

import { categoryService } from '@/services/category.service'

export function CategoryEdit() {
	const params = useParams<{ categoryId: string }>()

	const { data } = useQuery({
		queryKey: ['get category', params.categoryId],
		queryFn: () => categoryService.getById(params.categoryId)
	})

	return <CategoryForm category={data} />
}
