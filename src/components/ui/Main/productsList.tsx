'use client'

import { Button } from '@heroui/react'
import { useRouter } from 'next/navigation'

import { PUBLIC_URL } from '@/config/url.config'

import { IProduct } from '@/shared/types/product.interface'

import { ProductCard } from './productCard'

interface ProductCardProps {
	title?: string
	products: IProduct[]
}

export function ProductsList({ title, products }: ProductCardProps) {
	const router = useRouter()

	return (
		<>
			{products.length > 0 && (
				<div className='flex flex-col gap-8'>
					<div className='flex items-center justify-between'>
						<h1 className='text-5xl font-bold'>{title}</h1>
						<Button
							radius='full'
							variant='bordered'
							onPress={() => router.push(PUBLIC_URL.catalog())}
							className='border'
						>
							Смотреть все
						</Button>
					</div>
					<div className='grid grid-cols-4 gap-6'>
						{products.map(product => (
							<div key={product.id}>
								<ProductCard {...product} />
							</div>
						))}
					</div>
				</div>
			)}
		</>
	)
}
