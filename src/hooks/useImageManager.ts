import { arrayMove } from '@dnd-kit/sortable'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { optimizeImage } from '@/lib/optimize-image'

type ExistingImage = { type: 'existing'; url: string }
type NewImage = { type: 'new'; file: File; previewUrl: string }
export type ImageObject = ExistingImage | NewImage

interface UseImageManagerProps {
	initialUrls?: string[]
	isSingle?: boolean
}

/**
 * Универсальный хук для управления состоянием изображений (существующих и новых).
 * @param {string[]} [initialUrls=[]] - Массив URL изображений, уже существующих у сущности.
 * @param {boolean} [isSingle=false] - Режим одиночной загрузки. Заменяет изображение вместо добавления.
 */
export function useImageManager({
	initialUrls = [],
	isSingle = false
}: UseImageManagerProps = {}) {
	const [images, setImages] = useState<ImageObject[]>(() =>
		initialUrls.map(url => ({ type: 'existing', url }))
	)
	const [deletedServerUrls, setDeletedServerUrls] = useState<string[]>([])
	const imagesRef = useRef(images)
	imagesRef.current = images

	const initialUrlsJson = useMemo(
		() => JSON.stringify(initialUrls || []),
		[initialUrls]
	)

	useEffect(() => {
		const parsedUrls: string[] = JSON.parse(initialUrlsJson)
		setImages(parsedUrls.map(url => ({ type: 'existing', url })))
		setDeletedServerUrls([])
	}, [initialUrlsJson])

	const addFiles = useCallback(
		async (selectedFiles: FileList | null) => {
			if (!selectedFiles) return

			try {
				const filesToProcess = Array.from(selectedFiles)
				const optimizedFiles = await Promise.all(
					filesToProcess.map(file => optimizeImage(file))
				)

				const newImageObjects: NewImage[] = optimizedFiles.map(file => ({
					type: 'new',
					file,
					previewUrl: URL.createObjectURL(file)
				}))

				// Если включен режим одиночной загрузки, заменяем изображение
				if (isSingle) {
					// Если уже есть изображение, его нужно будет удалить с сервера
					if (imagesRef.current.length > 0) {
						const oldImage = imagesRef.current[0]
						if (oldImage.type === 'existing') {
							setDeletedServerUrls(prev => [...prev, oldImage.url])
						} else {
							URL.revokeObjectURL(oldImage.previewUrl)
						}
					}
					setImages([newImageObjects[0]]) // Берем только первый файл
				} else {
					setImages(prev => [...prev, ...newImageObjects])
				}
			} catch (error) {
				console.error('Ошибка при оптимизации изображений:', error)
			}
		},
		[isSingle]
	)

	const removeImage = useCallback(
		(indexToRemove: number) => {
			const imageToRemove = images[indexToRemove]

			if (imageToRemove.type === 'existing') {
				setDeletedServerUrls(prev => [...prev, imageToRemove.url])
			} else if (imageToRemove.type === 'new') {
				URL.revokeObjectURL(imageToRemove.previewUrl)
			}

			setImages(prev => prev.filter((_, index) => index !== indexToRemove))
		},
		[images]
	)

	const reorderImages = useCallback((oldIndex: number, newIndex: number) => {
		setImages(prev => arrayMove(prev, oldIndex, newIndex))
	}, [])

	useEffect(() => {
		return () => {
			imagesRef.current.forEach(image => {
				if (image.type === 'new') {
					URL.revokeObjectURL(image.previewUrl)
				}
			})
		}
	}, [])

	const result = useMemo(
		() => ({
			images,
			previews: images.map(img =>
				img.type === 'new' ? img.previewUrl : img.url
			),
			deletedServerUrls,
			addFiles,
			removeImage,
			reorderImages
		}),
		[images, deletedServerUrls, addFiles, removeImage, reorderImages]
	)

	return result
}
