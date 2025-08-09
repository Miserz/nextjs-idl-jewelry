'use client'

import {
	HeartIcon,
	ShoppingBagIcon,
	UserIcon
} from '@heroicons/react/24/outline'
import { Button, Tooltip } from '@heroui/react'
import Link from 'next/link'

import { PUBLIC_URL } from '@/config/url.config'

import { IMenuItem } from '@/shared/types/menu.interface'

export function NavigationButtons() {
	const routes: IMenuItem[] = [
		{
			icon: HeartIcon,
			link: PUBLIC_URL.favorites(),
			value: 'Избранное'
		},
		{
			icon: ShoppingBagIcon,
			link: PUBLIC_URL.cart(),
			value: 'Корзина'
		},
		{
			icon: UserIcon,
			link: PUBLIC_URL.account(),
			value: 'Личный кабинет'
		}
	]

	return (
		<div className='flex justify-end gap-2 w-full'>
			{routes.map(route => (
				<Link key={route.link} href={route.link}>
					<Tooltip content={route.value}>
						<Button isIconOnly radius='full' variant='light'>
							{route.icon && <route.icon className='size-6 stroke-2' />}
						</Button>
					</Tooltip>
				</Link>
			))}
		</div>
	)
}
