import Image from 'next/image'

import { ICategory } from '@/shared/types/category.interface'

export function CategoryCard({ category }: { category: ICategory }) {
	if (!category) return null

	return (
		<div className='relative w-full h-full rounded-2xl overflow-hidden'>
			<Image
				src={category.image}
				alt={category.name || 'category'}
				fill
				sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
				className='object-cover'
			/>

			<div className='absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent from-60% to-black overflow-hidden'>
				<span className='absolute bottom-5 left-7 text-white text-4xl lowercase font-medium truncate'>
					{category.name}
				</span>
			</div>
		</div>
	)
}
