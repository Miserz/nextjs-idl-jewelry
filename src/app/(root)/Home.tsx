'use client'

import Image from 'next/image'

import { CategoriesList } from '@/components/ui/Main/categoriesList'
import { ProductsList } from '@/components/ui/Main/productsList'
import { ContainerForeground } from '@/components/ui/container'

import { useGetCategories } from '@/hooks/queries/categories/useGetCategories'
import { useGetMostPopularProduct } from '@/hooks/queries/products/useGetMostPopularProduct'
import { useGetNewArrivalsProduct } from '@/hooks/queries/products/useGetNewArrivalsProducts'

export default function Home() {
	const { mostPopularProducts, isLoadingMostPopular } =
		useGetMostPopularProduct()
	const { newArrivalsProducts, isLoadingNewArrivals } =
		useGetNewArrivalsProduct()

	const { categories, isLoading } = useGetCategories()

	return (
		<div>
			<Image
				src='/images/Hero.png'
				alt='Hero'
				width={1440}
				height={720}
				className='relative z-0'
			/>
			<div className='relative bg-card rounded-4xl py-20 -mt-8 z-1 shadow-sm'>
				<ContainerForeground className='flex flex-col gap-25'>
					<ProductsList
						title='Самое популярное сейчас'
						products={mostPopularProducts || []}
					/>
					<ProductsList
						title='Новинки'
						products={newArrivalsProducts?.slice(0, 4) || []}
					/>
					<CategoriesList categories={categories || []} />
				</ContainerForeground>
			</div>
		</div>
	)
}
