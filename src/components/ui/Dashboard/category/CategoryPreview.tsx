import Image from 'next/image'

import { useFileDrop } from '@/hooks/useFileDrop'

import { DragDropOverlay } from '../DragDropOverlay'
import { UploadBtn } from '../UploadBtn'

interface ImageUploadProps {
	previews: string[]
	name?: string
	isInvalid?: boolean
	disabled?: boolean
	onSelect: (files: FileList | null) => void
}

export function CategoryPreview({
	previews,
	name,
	isInvalid = false,
	disabled = false,
	onSelect
}: ImageUploadProps) {
	const { isDraggingOver } = useFileDrop({
		onDrop: files => onSelect(files)
	})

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
					{previews.map(url => (
						<div
							key={url}
							className='relative w-full aspect-square cursor-pointer rounded-2xl'
						>
							<Image
								src={url}
								alt='Картинка'
								fill
								sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
								priority={true}
								className='object-cover rounded-2xl'
							/>
						</div>
					))}
				</div>
				{previews.length > 0 ? (
					<div className='relative h-full p-2 aspect-29/40'>
						<Image
							className='object-cover rounded-2xl'
							src={previews[0]}
							alt='Картинка'
							fill
							sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							priority={true}
						/>

						<div className='absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent from-60% to-black overflow-hidden'>
							<span className='absolute bottom-5 left-7 text-white text-4xl lowercase font-medium truncate'>
								{name || ''}
							</span>
						</div>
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
