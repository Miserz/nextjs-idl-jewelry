import { DocumentPlusIcon } from '@heroicons/react/24/outline'

interface DragDropOverlayProps {
	isDragging: boolean
}

export function DragDropOverlay({ isDragging }: DragDropOverlayProps) {
	if (!isDragging) return null

	return (
		<div className='pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-black/60'>
			<div className='flex w-full max-w-lg flex-col items-center justify-center gap-4 rounded-2xl border-4 border-dashed border-white bg-primary/10 p-8'>
				<DocumentPlusIcon className='size-16 text-white' />
				<span className='select-none text-center text-2xl font-medium text-white'>
					Перетащите для загрузки
				</span>
			</div>
		</div>
	)
}
