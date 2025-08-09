export const optimizeImage = (
	file: File,
	maxWidth = 1920,
	quality = 0.8
): Promise<File> => {
	return new Promise((resolve, reject) => {
		const img = new Image()
		img.src = URL.createObjectURL(file)
		img.onload = () => {
			URL.revokeObjectURL(img.src) // Освобождаем память

			const canvas = document.createElement('canvas')
			let { width, height } = img

			if (width > maxWidth) {
				height = (height * maxWidth) / width
				width = maxWidth
			}

			canvas.width = width
			canvas.height = height

			const ctx = canvas.getContext('2d')
			if (!ctx) {
				return reject(new Error('Не удалось получить 2D контекст canvas.'))
			}
			ctx.drawImage(img, 0, 0, width, height)

			canvas.toBlob(
				blob => {
					if (!blob) {
						return reject(new Error('Ошибка при создании Blob из canvas.'))
					}
					const newFileName =
						file.name.substring(0, file.name.lastIndexOf('.')) + '.webp'
					const optimizedFile = new File([blob], newFileName, {
						type: 'image/webp',
						lastModified: Date.now()
					})
					resolve(optimizedFile)
				},
				'image/webp',
				quality
			)
		}
		img.onerror = error => {
			URL.revokeObjectURL(img.src)
			reject(error)
		}
	})
}
