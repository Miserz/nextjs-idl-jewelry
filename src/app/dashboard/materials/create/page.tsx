import { Metadata } from 'next'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { CreateMaterial } from './CreateMaterial'

export const metadata: Metadata = {
	title: 'Создание материала',
	...NO_INDEX_PAGE
}

export default function CreateMaterialPage() {
	return <CreateMaterial />
}
