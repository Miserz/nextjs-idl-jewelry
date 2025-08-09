import Link from 'next/link'

import { PUBLIC_URL } from '@/config/url.config'

import { IMenuItem } from '@/shared/types/menu.interface'

export function NavigationBottom() {
	const routes: IMenuItem[] = [
		{
			link: PUBLIC_URL.privacy_policy(),
			value: 'Политика конфиденциальности'
		},
		{
			link: PUBLIC_URL.terms_of_service(),
			value: 'Пользовательское соглашение'
		},
		{
			link: PUBLIC_URL.contact(),
			value: 'help@idljewelry.com'
		},
		{
			link: PUBLIC_URL.contact(),
			value: '+7 (000) 000-00-00'
		}
	]

	return (
		<div className='flex justify-between gap-2 w-full py-4'>
			{routes.map(route => (
				<Link
					key={route.value}
					href={route.link}
					className='text-sm text-muted-foreground hover:text-muted-foreground/60 transition'
				>
					{route.value}
				</Link>
			))}
		</div>
	)
}
