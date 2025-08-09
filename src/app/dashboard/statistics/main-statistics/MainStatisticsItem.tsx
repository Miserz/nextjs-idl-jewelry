import { Card, CardBody, CardHeader, Skeleton } from '@heroui/react'
import CountUp from 'react-countup'

import { IMainStatistics } from '@/shared/types/statistics.interface'

import { formatPrice } from '@/lib/string/format-price'

import { getIcon } from './statistics.util'

interface MainStatisticsProps {
	item: IMainStatistics
	isLoading?: boolean
}

export function MainStatisticsItem({
	item,
	isLoading = false
}: MainStatisticsProps) {
	const Icon = getIcon(item.id)

	return (
		<Card className='shadow-sm'>
			<CardHeader className='p-4 flex-row items-center justify-between space-y-0 pb-2'>
				{isLoading ? (
					<Skeleton className='h-5 w-[140px] rounded-full' />
				) : (
					<h3 className='text-sm font-medium text-muted-foreground'>
						{item.name}
					</h3>
				)}

				{isLoading ? (
					<Skeleton className='size-5 rounded-full' />
				) : (
					<Icon className='size-5' />
				)}
			</CardHeader>
			<CardBody className='px-4 py-2'>
				{isLoading ? (
					<Skeleton className='h-8 w-[100px] rounded-full' />
				) : (
					<h2 className='text-2xl font-bold'>
						{item.id !== 1 ? (
							<CountUp end={item.value} />
						) : (
							<CountUp end={item.value} formattingFn={formatPrice} />
						)}
					</h2>
				)}
			</CardBody>
		</Card>
	)
}
