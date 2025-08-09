// 'use client';
import { Bars3Icon } from '@heroicons/react/24/outline'
import { Drawer, DrawerContent, useDisclosure } from '@heroui/react'

import { Sidebar } from './Sidebar'

export function MobileSidebar() {
	const { isOpen, onOpen, onOpenChange } = useDisclosure()

	return (
		<div className='flex items-center'>
			<Bars3Icon onClick={onOpen} className='size-6 cursor-pointer' />
			<Drawer
				size='xs'
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				placement='left'
			>
				<DrawerContent>
					<Sidebar />
				</DrawerContent>
			</Drawer>
		</div>
	)
}
