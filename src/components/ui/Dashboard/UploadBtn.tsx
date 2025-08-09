import { DocumentPlusIcon } from '@heroicons/react/24/outline'
import { useRef } from 'react'

import { cn } from '@/lib/utils'

interface UploadBtnProps {
	disabled?: boolean
	isInvalid?: boolean
	onSelect: (files: FileList | null) => void
}

export function UploadBtn({
	disabled = false,
	isInvalid = false,
	onSelect
}: UploadBtnProps) {
	const fileInputRef = useRef<HTMLInputElement>(null)

	const openFileDialog = () => {
		if (!disabled) fileInputRef.current?.click()
	}
	return (
		<div>
			<div
				onClick={openFileDialog}
				className={cn(
					'w-full aspect-square bg-muted border-3 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-primary/10 transition-background',
					{
						'opacity-50 cursor-not-allowed': disabled
					},
					{
						'border-danger bg-danger-50 hover:bg-danger-50': isInvalid
					}
				)}
			>
				<DocumentPlusIcon
					className={cn('size-10 text-muted-foreground', {
						'text-danger': isInvalid
					})}
				/>
				<span
					className={cn(
						'text-center text-sm font-medium text-muted-foreground select-none',
						{ 'text-danger': isInvalid }
					)}
				>
					Загрузить изображение
				</span>
			</div>
			<input
				type='file'
				multiple
				accept='image/*'
				className='hidden'
				ref={fileInputRef}
				disabled={disabled}
				onChange={e => {
					onSelect(e.target.files)
					e.target.value = ''
				}}
			/>
		</div>
	)
}
