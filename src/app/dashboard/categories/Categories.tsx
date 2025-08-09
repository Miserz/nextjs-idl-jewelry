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
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import {
	ColumnProps,
	DataTable,
	TableItem
} from '@/components/ui/Dashboard/data-table/DataTable'
import DataTableLoading from '@/components/ui/Dashboard/data-table/DataTableLoading'

import { DASHBOARD_URL } from '@/config/url.config'

import { useDeleteCategory } from '@/hooks/queries/categories/useDeleteCategory'
import { useGetCategories } from '@/hooks/queries/categories/useGetCategories'
import { useConfirm } from '@/hooks/useConfirm'

import { formatDate } from '@/lib/date/format-date'

export function Categories() {
	const { categories, isLoading } = useGetCategories()
	const { deleteCategory, isLoadingDelete } = useDeleteCategory()
	const router = useRouter()
	const confirm = useConfirm()

	const handleActions = async (key: string | number, row: TableItem) => {
		switch (key) {
			case 'edit':
				router.push(DASHBOARD_URL.categoryEdit(row.id))
				break
			case 'delete':
				const isConfirmed = await confirm({
					title: 'Удалить категорию?',
					description: `Вы уверены, что хотите удалить категорию "${row.name}"? Это действие необратимо.`
				})
				if (isConfirmed) {
					deleteCategory(row.id as string)
				}
				break
			default:
				break
		}
	}

	const categoryColumns: ColumnProps[] = [
		{ name: 'ID', uid: 'id', sortable: false },
		{
			name: 'Название',
			uid: 'name',
			sortable: true,
			render: row => (
				<div className='flex items-center gap-2 min-w-[150px]'>
					<Image
						src={row.image as string}
						alt={row.name as string}
						width={48}
						height={48}
						className='rounded-lg object-cover min-w-[48px] min-h-[48px] max-w-[48px] max-h-[48px]'
					/>
					<span>{row.name}</span>
				</div>
			)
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
							aria-label='Category Actions'
							variant='flat'
							onAction={key => handleActions(key, row)}
						>
							<DropdownItem
								key='edit'
								description='Вы можете редактировать категорию'
								startContent={<PencilSquareIcon className='size-5' />}
							>
								Редактировать
							</DropdownItem>
							<DropdownItem
								key='delete'
								color='danger'
								description='Вы можете удалить категорию'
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

	const formattedCategories: TableItem[] = categories
		? categories.map(category => ({
				id: category.id,
				name: category.name,
				image: category.image,
				createdAt: formatDate(category.createdAt)
			}))
		: []

	return (
		<>
			{isLoading || isLoadingDelete ? (
				<DataTableLoading />
			) : (
				<DataTable
					createLink={DASHBOARD_URL.categoryCreate()}
					columns={categoryColumns}
					data={formattedCategories}
					initialVisibleColumns={['name', 'createdAt', 'actions']}
					title='Категории'
					description='Просматривайте, редактируйте и управляйте всеми категориями.'
				/>
			)}
		</>
	)
}
