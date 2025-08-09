import Link from 'next/link'

import { PUBLIC_URL } from '@/config/url.config'

import { IMenuItem } from '@/shared/types/menu.interface'

import { Logo } from '../../header/logo/Logo'

interface ISection {
	title: string
	items: IMenuItem[]
}

export function NavigationTop() {
	const sections: ISection[] = [
		{
			title: 'Информация',
			items: [
				{
					link: PUBLIC_URL.about(),
					value: 'О нас'
				},
				{
					link: PUBLIC_URL.contact(),
					value: 'Контакты'
				}
			]
		},
		{
			title: 'Покупателям',
			items: [
				{
					link: PUBLIC_URL.root(),
					value: 'Доставка и оплата'
				},
				{
					link: PUBLIC_URL.root(),
					value: 'Уход за изделиями'
				},
				{
					link: PUBLIC_URL.root(),
					value: 'Часто задаваемые вопросы'
				}
			]
		},
		{
			title: 'Мы в соцсетях',
			items: [
				{
					link: PUBLIC_URL.root(),
					value: 'Вконтакте'
				},
				{
					link: PUBLIC_URL.root(),
					value: 'Telegram'
				}
			]
		}
	]

	return (
		<div className='flex justify-between gap-2 w-full py-9'>
			<ul>
				<li>
					<Logo />
				</li>
				<li>
					<p>&copy; 2025 Все права защищены.</p>
				</li>
			</ul>

			{sections.map(section => (
				<ul key={section.title}>
					<li className='font-medium text-lg mb-1'>{section.title}</li>
					{section.items.map(item => (
						<li key={item.value} className='mb-0.5'>
							<Link
								href={item.link}
								className='hover:text-primary/80 transition'
							>
								{item.value}
							</Link>
						</li>
					))}
				</ul>
			))}

			{/* {routes.map(route => (
				<Link
					key={route.link}
					href={route.link}
					className='text-sm text-muted-foreground hover:text-muted-foreground/60 transition'
				>
					{route.value}
				</Link>
			))} */}
		</div>
	)
}
