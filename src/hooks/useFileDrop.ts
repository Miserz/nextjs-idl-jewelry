import { useEffect, useRef, useState } from 'react'

interface UseFileDropProps {
	onDrop: (files: FileList) => void
}

export function useFileDrop({ onDrop }: UseFileDropProps) {
	const [isDraggingOver, setIsDraggingOver] = useState(false)
	const dragCounter = useRef(0)

	useEffect(() => {
		const handleDragEnter = (e: DragEvent) => {
			e.preventDefault()
			e.stopPropagation()
			dragCounter.current++
			if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
				setIsDraggingOver(true)
			}
		}

		const handleDragLeave = (e: DragEvent) => {
			e.preventDefault()
			e.stopPropagation()
			dragCounter.current--
			if (dragCounter.current === 0) {
				setIsDraggingOver(false)
			}
		}

		const handleDragOver = (e: DragEvent) => {
			e.preventDefault()
			e.stopPropagation()
		}

		const handleDrop = (e: DragEvent) => {
			e.preventDefault()
			e.stopPropagation()
			setIsDraggingOver(false)
			dragCounter.current = 0
			if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
				onDrop(e.dataTransfer.files)
			}
		}

		window.addEventListener('dragenter', handleDragEnter)
		window.addEventListener('dragleave', handleDragLeave)
		window.addEventListener('dragover', handleDragOver)
		window.addEventListener('drop', handleDrop)

		return () => {
			window.removeEventListener('dragenter', handleDragEnter)
			window.removeEventListener('dragleave', handleDragLeave)
			window.removeEventListener('dragover', handleDragOver)
			window.removeEventListener('drop', handleDrop)
		}
	}, [onDrop])

	return { isDraggingOver }
}
