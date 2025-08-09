'use client'

import { CardBody } from '@heroui/react'

import { CustomCard } from '@/components/ui/card'

import { MobileSidebar } from '../sidebar/MobileSidebar'

export function Header() {
	return (
		<CustomCard className='lg:hidden sticky top-0 z-50 min-h-[40px] rounded-none bg-muted/60 backdrop-blur-sm'>
			<CardBody className='flex flex-row'>
				<MobileSidebar />
			</CardBody>
		</CustomCard>
	)
}
