import {
	ArrowLeftStartOnRectangleIcon,
	ChartPieIcon,
	UserIcon
} from '@heroicons/react/24/outline'
import {
	Dropdown,
	DropdownItem,
	DropdownItemProps,
	DropdownMenu,
	DropdownTrigger,
	Skeleton,
	User
} from '@heroui/react'
import { useRouter } from 'next/navigation'

import { DASHBOARD_URL, PUBLIC_URL } from '@/config/url.config'

import { useProfile } from '@/hooks/useProfile'

export function UserMenu() {
	const { user, isLoading } = useProfile()
	const router = useRouter()

	const handleActions = (key: string | number) => {
		switch (key) {
			case 'account':
				router.push(PUBLIC_URL.account())
				break
			case 'dashboard':
				router.push(DASHBOARD_URL.home())
				break
			case 'logout':
				break
			default:
				break
		}
	}

	const items: DropdownItemProps[] = [
		{
			key: 'account',
			startContent: <UserIcon className='size-5' />,
			children: 'Личный кабинет'
		},
		{
			key: 'dashboard',
			startContent: <ChartPieIcon className='size-5' />,
			children: 'Панель управления'
		},
		{
			key: 'logout',
			color: 'danger',
			startContent: <ArrowLeftStartOnRectangleIcon className='size-5' />,
			children: 'Выйти'
		}
	]

	return (
		<>
			{isLoading ? (
				<div className='flex space-x-2'>
					<Skeleton className='size-10 rounded-full' />
					<div className='flex flex-col space-y-1'>
						<Skeleton className='h-5 w-[40px] rounded-full' />
						<Skeleton className='h-4 w-[90px] rounded-full' />
					</div>
				</div>
			) : (
				user && (
					<Dropdown>
						<DropdownTrigger>
							<User
								avatarProps={{
									src: user.picture,
									showFallback: true
								}}
								className='transition-transform cursor-pointer justify-start'
								description={'Администратор'}
								name={user.name}
							/>
						</DropdownTrigger>
						<DropdownMenu
							aria-label='User menu'
							variant='flat'
							items={items}
							onAction={handleActions}
						>
							{item => (
								<DropdownItem
									key={item.key}
									color={item.key === 'logout' ? 'danger' : 'default'}
									startContent={item.startContent}
								>
									{item.children}
								</DropdownItem>
							)}
						</DropdownMenu>
					</Dropdown>
				)
			)}
		</>
	)
}
