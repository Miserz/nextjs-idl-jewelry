'use client'

import {
	EllipsisVerticalIcon,
	PencilSquareIcon,
	TrashIcon
} from '@heroicons/react/24/outline'
import {
	Button,
	Chip,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger
} from '@heroui/react'
import { useRouter } from 'next/navigation'

import {
	ColumnProps,
	DataTable,
	TableItem
} from '@/components/ui/Dashboard/data-table/DataTable'
import DataTableLoading from '@/components/ui/Dashboard/data-table/DataTableLoading'

import { DASHBOARD_URL } from '@/config/url.config'

import { useDeleteMaterial } from '@/hooks/queries/materials/useDeleteMaterial'
import { useGetMaterials } from '@/hooks/queries/materials/useGetMaterials'
import { useConfirm } from '@/hooks/useConfirm'

import { formatDate } from '@/lib/date/format-date'

export function Materials() {
	const { materials, isLoading } = useGetMaterials()
	const { deleteMaterial, isLoadingDelete } = useDeleteMaterial()
	const router = useRouter()
	const confirm = useConfirm()

	const handleActions = async (key: string | number, row: TableItem) => {
		switch (key) {
			case 'edit':
				router.push(DASHBOARD_URL.materialEdit(row.id))
				break
			case 'delete':
				const isConfirmed = await confirm({
					title: 'Удалить материал?',
					description: `Вы уверены, что хотите удалить материал "${row.name}"? Это действие необратимо.`
				})
				if (isConfirmed) {
					deleteMaterial(row.id as string)
				}
				break
			default:
				break
		}
	}

	const materialColumns: ColumnProps[] = [
		{ name: 'ID', uid: 'id', sortable: false },
		{
			name: 'Название',
			uid: 'name',
			sortable: true
		},
		{
			name: 'Дата создания',
			uid: 'createdAt',
			sortable: true,
			render: row => <Chip variant='flat'>{row.createdAt}</Chip>
		},
		{
			name: 'Действия',
			uid: 'actions',
			align: 'end',
			render: row => (
				<>
					<Dropdown>
						<DropdownTrigger>
							<Button variant='light' size='sm' isIconOnly>
								<EllipsisVerticalIcon className='size-6 text-muted-foreground' />
							</Button>
						</DropdownTrigger>
						<DropdownMenu
							aria-label='Material Actions'
							variant='flat'
							onAction={key => handleActions(key, row)}
						>
							<DropdownItem
								key='edit'
								description='Вы можете редактировать материал'
								startContent={<PencilSquareIcon className='size-5' />}
							>
								Редактировать
							</DropdownItem>
							<DropdownItem
								key='delete'
								color='danger'
								description='Вы можете удалить материал'
								startContent={<TrashIcon className='size-5' />}
							>
								Удалить
							</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				</>
			)
		}
	]

	const formattedMaterials: TableItem[] = materials
		? materials.map(material => ({
				id: material.id,
				name: material.name,
				createdAt: formatDate(material.createdAt)
			}))
		: []

	return (
		<>
			{isLoading || isLoadingDelete ? (
				<DataTableLoading />
			) : (
				<DataTable
					createLink={DASHBOARD_URL.materialCreate()}
					columns={materialColumns}
					data={formattedMaterials}
					initialVisibleColumns={['name', 'createdAt', 'actions']}
					title='Материалы'
					description='Просматривайте, редактируйте и управляйте всеми материалами.'
				/>
			)}
		</>
	)
}
