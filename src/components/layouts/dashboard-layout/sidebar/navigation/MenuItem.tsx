'use client'

import { PlusCircleIcon as PlusCircleIconOutline } from '@heroicons/react/24/outline'
import { PlusCircleIcon as PlusCircleIconSolid } from '@heroicons/react/24/solid'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { IMenuDashboardItem } from '@/shared/types/menu.interface'

import { cn } from '@/lib/utils'

interface MenuItemProps {
	route: IMenuDashboardItem
}

export function MenuItem({ route }: MenuItemProps) {
	const pathname = usePathname()
	const isActive = pathname === route.link

	return (
		<div
			className={cn(
				'flex items-center justify-between text-sm font-medium rounded-lg hover:bg-primary/10 hover:shadow-sm bg-transparent transition-all duration-200',
				{
					'bg-primary hover:bg-primary hover:shadow-none': isActive
				}
			)}
		>
			<Link
				href={route.link}
				className={cn(
					'flex items-center gap-x-3 py-2.5 px-3 grow text-muted-foreground',
					{
						'text-white': isActive
					}
				)}
			>
				{route.icon && <route.icon className='size-5' />}
				{route.value}
			</Link>

			{route.addLink && (
				<Link
					href={route.addLink}
					className='p-2.5 group'
					aria-label={`Create new ${route.value}`}
				>
					{pathname === route.addLink ? (
						<PlusCircleIconSolid className='size-5 text-primary' />
					) : (
						<PlusCircleIconOutline
							className={cn(
								'size-5 transition-colors text-muted-foreground group-hover:text-primary',
								{
									'text-white group-hover:text-muted-foreground': isActive
								}
							)}
						/>
					)}
				</Link>
			)}
		</div>
	)
}
