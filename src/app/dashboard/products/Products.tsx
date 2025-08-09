'use client'

import {
	ArrowTopRightOnSquareIcon,
	EllipsisVerticalIcon,
	PencilSquareIcon,
	TrashIcon
} from '@heroicons/react/24/outline'
import {
	Button,
	Chip,
	ChipProps,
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

import { DASHBOARD_URL, PUBLIC_URL } from '@/config/url.config'

import { useDeleteProduct } from '@/hooks/queries/products/useDeleteProduct'
import { useGetProducts } from '@/hooks/queries/products/useGetProducts'
import { useConfirm } from '@/hooks/useConfirm'

import { formatDate } from '@/lib/date/format-date'
import { formatPrice } from '@/lib/string/format-price'

export function Products() {
	const { products, isLoading } = useGetProducts()
	const { deleteProduct, isLoadingDelete } = useDeleteProduct()
	const router = useRouter()
	const confirm = useConfirm()

	const handleActions = async (key: string | number, row: TableItem) => {
		switch (key) {
			case 'preview':
				router.push(PUBLIC_URL.product(row.id))
				break
			case 'edit':
				router.push(DASHBOARD_URL.productEdit(row.id))
				break
			case 'delete':
				const isConfirmed = await confirm({
					title: 'Удалить товар?',
					description: `Вы уверены, что хотите удалить товар "${row.name}"? Это действие необратимо.`
				})
				if (isConfirmed) {
					deleteProduct(row.id as string)
				}
				break
			default:
				break
		}
	}

	const productColumns: ColumnProps[] = [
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
			name: 'Цена',
			uid: 'price',
			sortable: true,
			render: row => <Chip variant='flat'>{row.price}</Chip>
		},
		{
			name: 'Скидка',
			uid: 'discount',
			sortable: true,
			render: row => {
				const discount = row.discount as number
				let color: ChipProps['color'] = 'default'
				if (discount > 0) {
					color = 'danger'
				} else if (discount === 0) {
					color = 'default'
				}

				return (
					<Chip color={color} variant='flat'>
						{row.discount ? row.discount + ' %' : 'Нет скидки'}
					</Chip>
				)
			}
		},
		{
			name: 'Наличие',
			uid: 'stock',
			sortable: true,
			render: row => {
				const stock = row.stock as number
				let color: ChipProps['color'] = 'default'
				if (stock === 1) {
					color = 'warning'
				} else if (stock === 0) {
					color = 'danger'
				}
				return (
					<Chip color={color} variant='flat'>
						{stock > 0 ? `${stock} шт` : 'Нет в наличии'}
					</Chip>
				)
			}
		},
		{
			name: 'Категория',
			uid: 'category',
			sortable: true,
			render: row => <Chip variant='flat'>{row.category}</Chip>
		},
		{
			name: 'Материалы',
			uid: 'materials',
			sortable: true,
			render: row => {
				const materials = row.materials as string
				let size: ChipProps['size'] = 'sm'
				if (materials.split(', ').length > 1) {
					size = 'sm'
				} else if (materials.split(', ').length === 1) {
					size = 'md'
				}
				return (
					<div className='flex flex-wrap gap-1'>
						{materials.split(', ').map(
							material =>
								material && (
									<Chip key={material} variant='flat' size={size}>
										{material}
									</Chip>
								)
						)}
					</div>
				)
			}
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
							aria-label='Product Actions'
							variant='flat'
							onAction={key => handleActions(key, row)}
						>
							<DropdownItem
								key='preview'
								description='Перейти на страницу товара'
								startContent={<ArrowTopRightOnSquareIcon className='size-5' />}
							>
								Посмотреть
							</DropdownItem>
							<DropdownItem
								key='edit'
								description='Вы можете редактировать товар'
								startContent={<PencilSquareIcon className='size-5' />}
							>
								Редактировать
							</DropdownItem>
							<DropdownItem
								key='delete'
								color='danger'
								description='Вы можете удалить товар'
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

	const formattedProducts: TableItem[] = products
		? products.map(product => ({
				id: product.id,
				name: product.name,
				image: product.images[0],
				price: formatPrice(product.price),
				discount: product.discount,
				stock: product.stock,
				category: product.category.name,
				materials:
					product.materials?.map(material => material.name).join(', ') || '',
				createdAt: formatDate(product.createdAt)
			}))
		: []

	return (
		<>
			{isLoading || isLoadingDelete ? (
				<DataTableLoading />
			) : (
				<DataTable
					createLink={DASHBOARD_URL.productCreate()}
					columns={productColumns}
					data={formattedProducts}
					initialVisibleColumns={[
						'name',
						'price',
						'discount',
						'stock',
						'category',
						'materials',
						'createdAt',
						'actions'
					]}
					title='Товары'
					description='Просматривайте, редактируйте и управляйте всеми товарами в каталоге.'
				/>
			)}
		</>
	)
}
