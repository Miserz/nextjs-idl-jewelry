import { addToast } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'
import { useMemo } from 'react'

import { fileService } from '@/services/file.service'

export function useDeleteFiles() {
	const { mutate: deleteFiles, isPending: isDeleting } = useMutation({
		mutationKey: ['delete files'],
		mutationFn: (paths: string[]) => fileService.delete(paths),
		onError() {
			addToast({
				title: 'Ошибка',
				description: 'Ошибка при удалении файлов',
				color: 'danger'
			})
		}
	})

	return useMemo(
		() => ({
			deleteFiles,
			isDeleting
		}),
		[deleteFiles, isDeleting]
	)
}
