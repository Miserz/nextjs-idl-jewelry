import { useGetStatistics } from '@/hooks/queries/statistics/useGetStatistics'

import { MainStatisticsItem } from './MainStatisticsItem'

export function MainStatistics() {
	const { main, isLoadingMain } = useGetStatistics()

	const placeholders = Array.from({ length: 4 }, (_, idx) => (
		<MainStatisticsItem
			key={idx}
			isLoading
			item={{ id: idx, name: '', value: 0 }}
		/>
	))

	return (
		<div className='mt-3 grid grid-cols-1 gap-4 gap-x-8 transition-all sm:grid-cols-2 xl:grid-cols-4'>
			{isLoadingMain ? (
				placeholders
			) : main?.length ? (
				main.map(item => <MainStatisticsItem key={item.id} item={item} />)
			) : (
				<div>Нет данных</div>
			)}
		</div>
	)
}
