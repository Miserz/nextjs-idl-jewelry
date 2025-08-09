import { addToast } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'

import { fileService } from '@/services/file.service'

export function useUpload() {
	const { mutateAsync: uploadFiles, isPending: isUploading } = useMutation({
		mutationKey: ['upload files'],
		mutationFn: (data: { formData: FormData; folder?: string }) =>
			fileService.upload(data.formData, data.folder),
		onError() {
			addToast({
				title: 'Ошибка',
				description: 'Ошибка при загрузке файлов',
				color: 'danger'
			})
		}
	})

	const upload = async (files: File[], folder?: string) => {
		if (!files.length) return []
		const formData = new FormData()
		files.forEach(file => formData.append('files', file))
		const data = await uploadFiles({ formData, folder })
		return data.map(file => file.url)
	}

	return { upload, isUploading }
}
