'use client'

import { HeartIcon } from '@heroicons/react/24/outline'
import { Button, Chip } from '@heroui/react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef, useState } from 'react'

import { PUBLIC_URL } from '@/config/url.config'

interface ProductCardProps {
	id: string
	name: string
	price: number
	badge?: 'NEW' | 'HOT'
	discount?: number
	images: string[]
}

export function ProductCard({
	id,
	name,
	price,
	badge,
	discount,
	images
}: ProductCardProps) {
	const [index, setIndex] = useState(0)
	const containerRef = useRef<HTMLDivElement | null>(null)

	const handleMouseLeave = () => {
		setIndex(0)
	}

	const handleMouseMove = (e: React.MouseEvent) => {
		if (images.length <= 1) return
		const el = containerRef.current
		if (!el) return
		const rect = el.getBoundingClientRect()
		const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width)
		const frac = rect.width === 0 ? 0 : x / rect.width
		const newIndex = Math.floor(frac * images.length)
		setIndex(Math.min(images.length - 1, Math.max(0, newIndex)))
	}

	return (
		<Link
			href={PUBLIC_URL.product(id)}
			className='max-w-[280.5px] flex flex-col w-full'
		>
			<div
				ref={containerRef}
				className='relative w-full aspect-35/32 rounded-t-2xl overflow-hidden'
				onMouseLeave={handleMouseLeave}
				onMouseMove={handleMouseMove}
			>
				<Image
					src={images[index]}
					alt={name}
					fill
					sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
					className='object-cover'
					style={{ transition: 'opacity 180ms ease' }}
				/>

				<div className='top-0 left-0 w-full absolute px-4 py-3 flex justify-between'>
					{discount || badge ? (
						<Chip
							color={
								discount ? 'danger' : badge === 'NEW' ? 'danger' : 'primary'
							}
							size='lg'
							className='font-medium text-sm'
						>
							{discount ? `-${discount}%` : badge}
						</Chip>
					) : (
						<div />
					)}
					<Button isIconOnly radius='full' size='sm'>
						<HeartIcon className='size-6' />
					</Button>
				</div>
			</div>

			<div className='relative border rounded-2xl w-full py-3 px-4 flex flex-col gap-2 -mt-4 z-10 bg-card'>
				<div
					className='absolute left-1/2 transform -translate-x-1/2 -top-3 flex gap-2 items-center px-2'
					aria-hidden
				>
					{images.map((_, i) => (
						<span
							key={i}
							className={`block rounded-full transition-all duration-200 bg-white ${i === index ? 'w-8 h-1 opacity-100' : 'w-4 h-1 opacity-40'}`}
						/>
					))}
				</div>
				<h4 className='font-medium text-xl line-clamp-2'>{name}</h4>
				<h3 className='font-bold text-xl'>{price + ' ₽'}</h3>
			</div>
		</Link>
	)
}
