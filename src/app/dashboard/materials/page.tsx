import { Metadata } from 'next'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { Materials } from './Materials'

export const metadata: Metadata = {
	title: 'Материалы',
	...NO_INDEX_PAGE
}

export default function MaterialsPage() {
	return <Materials />
}
