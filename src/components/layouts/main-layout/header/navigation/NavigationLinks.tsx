import Link from 'next/link'

import { PUBLIC_URL } from '@/config/url.config'

import { IMenuItem } from '@/shared/types/menu.interface'

export function NavigationLinks() {
	const routes: IMenuItem[] = [
		{
			value: 'Главная',
			link: PUBLIC_URL.home()
		},
		{
			value: 'Каталог',
			link: PUBLIC_URL.catalog()
		},
		{
			value: 'О нас',
			link: PUBLIC_URL.about()
		}
	]
	return (
		<nav className='flex gap-10 w-full justify-center'>
			{routes.map(route => (
				<Link
					key={route.link}
					href={route.link}
					className='font-medium relative overflow-hidden after:content-[""] after:absolute after:left-1/2 after:bottom-0 after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300 hover:after:w-full hover:after:left-0'
				>
					{route.value}
				</Link>
			))}
		</nav>
	)
}
