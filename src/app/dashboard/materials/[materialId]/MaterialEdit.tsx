'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { MaterialForm } from '@/components/ui/Dashboard/MaterialForm'

import { materialService } from '@/services/material.service'

export function MaterialEdit() {
	const params = useParams<{ materialId: string }>()

	const { data } = useQuery({
		queryKey: ['get material', params.materialId],
		queryFn: () => materialService.getById(params.materialId)
	})

	return <MaterialForm material={data} />
}
