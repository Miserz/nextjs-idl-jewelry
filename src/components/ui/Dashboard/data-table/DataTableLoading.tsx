import { CardBody, CardHeader, Skeleton, Spinner } from '@heroui/react'
import { FC } from 'react'

import { CustomCard } from '../../card'

const DataTableLoading: FC = () => {
	return (
		<div className='flex flex-col gap-4'>
			<CustomCard>
				<CardHeader className='flex flex-row justify-between'>
					<Skeleton className='h-[40px] w-[130px] rounded-lg' />
					<Skeleton className='h-[40px] w-[115px] rounded-lg' />
				</CardHeader>
				<CardBody className='grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-[1fr_auto]'>
					<Skeleton className='h-[40px] w-full rounded-lg' />
					<div className='flex gap-2 justify-end'>
						<Skeleton className='h-[40px] w-[200px] rounded-lg' />
						<Skeleton className='h-[40px] w-[115px] rounded-lg' />
					</div>
				</CardBody>
			</CustomCard>
			<CustomCard>
				<CardHeader>
					<Skeleton className='h-[40px] w-full rounded-lg' />
				</CardHeader>
				<CardBody className='min-h-[200px] flex items-center justify-center'>
					<Spinner />
				</CardBody>
			</CustomCard>
		</div>
	)
}

export default DataTableLoading
