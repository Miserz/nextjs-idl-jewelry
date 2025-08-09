import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Chip } from '@heroui/react'
import Image from 'next/image'

import { cn } from '@/lib/utils'

interface PreviewItemProps {
	id: number
	url: string
	selected: boolean
	onClick(): void
	onRemove(): void
}

export function PreviewItem({
	id,
	url,
	selected,
	onClick,
	onRemove
}: PreviewItemProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging
	} = useSortable({
		id: id.toString(),

		animateLayoutChanges: ({ isDragging: currentlyDragging, wasDragging }) =>
			!currentlyDragging && wasDragging
	})

	const style = {
		transform: CSS.Transform.toString(transform),
		transition: transition,
		zIndex: isDragging ? 999 : undefined
	}

	return (
		<div
			ref={setNodeRef}
			{...attributes}
			{...listeners}
			style={style}
			className='relative w-full aspect-square cursor-pointer rounded-2xl'
		>
			<Image
				src={url}
				alt='Картинка'
				fill
				sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				priority={id === 0}
				onClick={onClick}
				className='object-cover rounded-2xl'
			/>
			{selected && (
				<div
					className={cn(
						'absolute top-0 bottom-0 w-full h-full rounded-2xl pointer-events-none',
						{ 'border-2 border-primary ring-2 ring-inset ring-card': selected }
					)}
				/>
			)}
			<button
				type='button'
				onClick={e => {
					e.stopPropagation()
					onRemove()
				}}
				className='absolute top-1 right-1 bg-black/60 p-1 rounded-full text-white hover:bg-black/80 transition cursor-pointer z-50'
			>
				<XMarkIcon className='size-4' />
			</button>
			{id === 0 && (
				<Chip color='danger' size='sm' className="absolute top-1 left-1">
					Главное
				</Chip>
			)}
		</div>
	)
}
