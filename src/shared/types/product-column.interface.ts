import { TableItem } from '@/components/ui/Dashboard/data-table/DataTable'

export interface IProductColumn extends TableItem {
	id: string
	name: string
	image: string
	price: string
	category: string
	materials: string
}
