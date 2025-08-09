import { ICategory } from '@/shared/types/category.interface'

import { CategoryCard } from './categoryCard'

interface CategoriesListProps {
	categories: ICategory[]
}

export function CategoriesList({ categories }: CategoriesListProps) {
	if (!categories || categories.length === 0) return null

	const first = categories[0] ?? null
	const second = categories[1] ?? null
	const rightItems = categories.slice(2, 5)

	return (
		<div className='grid grid-cols-3 gap-6'>
			<div className='aspect-191/240'>
				{first && <CategoryCard category={first} />}
			</div>

			<div className='aspect-191/240'>
				{second && <CategoryCard category={second} />}
			</div>

			<div className='relative w-full grid grid-rows-3 gap-6 aspect-191/240'>
				{rightItems.map((cat, idx) => (
					<CategoryCard key={cat?.id ?? `cat-${idx}`} category={cat} />
				))}
			</div>
		</div>
	)
}
