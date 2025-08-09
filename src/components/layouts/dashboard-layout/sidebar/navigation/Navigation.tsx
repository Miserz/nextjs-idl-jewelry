'use client'

import {
	BookOpenIcon,
	ChartBarIcon,
	CubeIcon,
	DocumentTextIcon,
	PhoneIcon,
	PhotoIcon,
	ShoppingCartIcon,
	Squares2X2Icon,
	TagIcon,
	TruckIcon,
	UsersIcon
} from '@heroicons/react/24/outline'
import { AnimatePresence, motion } from 'framer-motion'

import { DASHBOARD_URL } from '@/config/url.config'

import { IMenuDashboardItem } from '@/shared/types/menu.interface'

import { MenuItem } from './MenuItem'

interface ISection {
	title: string
	items: IMenuDashboardItem[]
}

export function Navigation({ searchTerm }: { searchTerm: string }) {
	const sections: ISection[] = [
		{
			title: 'Аналитика',
			items: [
				{
					icon: ChartBarIcon,
					link: DASHBOARD_URL.home(),
					value: 'Статистика'
				}
			]
		},
		{
			title: 'Каталог',
			items: [
				{
					icon: CubeIcon,
					link: DASHBOARD_URL.products(),
					value: 'Товары',
					addLink: DASHBOARD_URL.productCreate()
				},
				{
					icon: Squares2X2Icon,
					link: DASHBOARD_URL.categories(),
					value: 'Категории',
					addLink: DASHBOARD_URL.categoryCreate()
				},
				{
					icon: DocumentTextIcon,
					link: DASHBOARD_URL.materials(),
					value: 'Материалы',
					addLink: DASHBOARD_URL.materialCreate()
				}
			]
		},
		{
			title: 'Продажи',
			items: [
				{
					icon: ShoppingCartIcon,
					link: DASHBOARD_URL.orders(),
					value: 'Заказы'
				},
				{
					icon: UsersIcon,
					link: DASHBOARD_URL.users(),
					value: 'Клиенты'
				}
			]
		},
		{
			title: 'Маркетинг',
			items: [
				{
					icon: PhotoIcon,
					link: DASHBOARD_URL.banners(),
					value: 'Баннеры',
					addLink: DASHBOARD_URL.bannerCreate()
				},
				{
					icon: BookOpenIcon,
					link: DASHBOARD_URL.stories(),
					value: 'Сторис',
					addLink: DASHBOARD_URL.storyCreate()
				},
				{
					icon: TagIcon,
					link: DASHBOARD_URL.promotions(),
					value: 'Акции и скидки',
					addLink: DASHBOARD_URL.promotionCreate()
				}
			]
		},
		{
			title: 'Настройки',
			items: [
				{
					icon: PhoneIcon,
					link: DASHBOARD_URL.contacts(),
					value: 'Контакты'
				},
				{
					icon: TruckIcon,
					link: DASHBOARD_URL.promotions(),
					value: 'Доставка'
				}
			]
		}
	]

	const filteredSections = sections
		.map(section => {
			if (!searchTerm.trim()) {
				return section
			}

			const filteredItems = section.items.filter(item =>
				item.value?.toLowerCase().includes(searchTerm.toLowerCase())
			)

			if (filteredItems.length > 0) {
				return { ...section, items: filteredItems }
			}

			return null
		})
		.filter(Boolean) as ISection[]

	const menuItemVariants = {
		hidden: { opacity: 0, x: -20 },
		visible: { opacity: 1, x: 0 },
		exit: { opacity: 0, x: -20, transition: { duration: 0.15 } }
	}

	return (
		<div className='flex flex-col w-full flex-1 overflow-y-auto gap-y-4'>
			{filteredSections.map(section => (
				<div key={section.title} className='flex flex-col w-full space-y-1'>
					<motion.span layout className='text-xs text-muted-foreground pb-1'>
						{section.title}
					</motion.span>

					<AnimatePresence>
						{section.items.map(item => (
							<motion.div
								key={item.link}
								variants={menuItemVariants}
								initial='hidden'
								animate='visible'
								exit='exit'
								layout='position'
							>
								<MenuItem route={item} />
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			))}
		</div>
	)
}
