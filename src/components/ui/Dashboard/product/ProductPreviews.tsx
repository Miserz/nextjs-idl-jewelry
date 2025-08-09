import {
	DndContext,
	DragEndEvent,
	KeyboardSensor,
	MouseSensor,
	TouchSensor,
	closestCenter,
	useSensor,
	useSensors
} from '@dnd-kit/core'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import {
	SortableContext,
	sortableKeyboardCoordinates,
	verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { Chip } from '@heroui/react'
import Image from 'next/image'
import { useState } from 'react'

import { UploadBtn } from '@/components/ui/Dashboard/UploadBtn'

import { useFileDrop } from '@/hooks/useFileDrop'

import { DragDropOverlay } from '../DragDropOverlay'

import { PreviewItem } from './PreviewItem'

interface ImageUploadProps {
	previews: string[]
	isInvalid?: boolean
	disabled?: boolean
	onSelect: (files: FileList | null) => void
	onRemove: (index: number) => void
	onReorder: (oldIndex: number, newIndex: number) => void
}

export function ProductPreviews({
	previews,
	isInvalid = false,
	disabled = false,
	onSelect,
	onRemove,
	onReorder
}: ImageUploadProps) {
	const [selectedIndex, setSelectedIndex] = useState(0)
	const { isDraggingOver } = useFileDrop({
		onDrop: files => onSelect(files)
	})

	const sensors = useSensors(
		useSensor(MouseSensor, {
			activationConstraint: {
				distance: 5
			}
		}),
		useSensor(TouchSensor, {
			activationConstraint: {
				delay: 250,
				tolerance: 5
			}
		}),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates
		})
	)

	const handleRemove = (index: number) => {
		onRemove(index)

		// Логика смещения selectedIndex
		if (previews.length <= 1) {
			setSelectedIndex(0)
		} else if (index === selectedIndex) {
			setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0))
		} else if (index < selectedIndex) {
			setSelectedIndex(prev => prev - 1)
		}
	}

	const handleDragEnd = ({ active, over }: DragEndEvent) => {
		if (!over || active.id === over.id) return
		const oldIndex = Number(active.id)
		const newIndex = Number(over.id)

		onReorder(oldIndex, newIndex)

		// Логика обновления selectedIndex после перетаскивания
		if (oldIndex === selectedIndex) {
			setSelectedIndex(newIndex)
		} else if (oldIndex < selectedIndex && newIndex >= selectedIndex) {
			setSelectedIndex(selectedIndex - 1)
		} else if (oldIndex > selectedIndex && newIndex <= selectedIndex) {
			setSelectedIndex(selectedIndex + 1)
		}
	}

	return (
		<>
			<DragDropOverlay isDragging={isDraggingOver} />

			<div className='flex gap-4 h-[300px] sm:h-[600px] md:h-[400px] xl:h-[560px] w-full'>
				<div className='w-[110px] sm:w-[120px] xl:w-[130px] flex flex-col gap-2'>
					<UploadBtn
						disabled={disabled}
						isInvalid={isInvalid}
						onSelect={onSelect}
					/>
					<DndContext
						sensors={sensors}
						collisionDetection={closestCenter}
						modifiers={[restrictToVerticalAxis]}
						onDragEnd={handleDragEnd}
					>
						<SortableContext
							items={previews.map((_, id) => id.toString())}
							strategy={verticalListSortingStrategy}
						>
							<div className='flex flex-col gap-2 h-full overflow-y-auto scrollbar-hide'>
								{previews.map((url, id) => (
									<PreviewItem
										key={url}
										id={id}
										url={url}
										selected={selectedIndex === id}
										onClick={() => setSelectedIndex(id)}
										onRemove={() => handleRemove(id)}
									/>
								))}
							</div>
						</SortableContext>
					</DndContext>
				</div>
				{previews.length > 0 ? (
					<div className='relative h-full p-2 aspect-29/40'>
						<Image
							className='object-cover rounded-2xl'
							src={previews[selectedIndex]}
							alt='Картинка'
							fill
							sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							priority={selectedIndex === 0}
						/>
						{selectedIndex === 0 && (
							<Chip color='danger'>Главное изображение</Chip>
						)}
					</div>
				) : (
					<div className='h-full bg-muted rounded-2xl flex items-center justify-center px-10 aspect-29/40'>
						<span className='text-muted-foreground text-center'>
							Загрузите изображение для предпросмотра
						</span>
					</div>
				)}
			</div>
		</>
	)
}
