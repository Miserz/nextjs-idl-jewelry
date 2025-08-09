import { Metadata } from 'next'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { MaterialEdit } from './MaterialEdit'

export const metadata: Metadata = {
	title: 'Редактирование материала',
	...NO_INDEX_PAGE
}

export default function MaterialEditPage() {
	return <MaterialEdit />
}
