import {
	ChevronDownIcon,
	MagnifyingGlassIcon,
	PlusIcon
} from '@heroicons/react/24/outline'
import {
	Button,
	CardBody,
	CardHeader,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Input,
	Pagination,
	Selection,
	SortDescriptor,
	Table,
	TableBody,
	TableCell,
	TableColumn,
	TableHeader,
	TableRow
} from '@heroui/react'
import { useRouter } from 'next/navigation'
import React from 'react'

import { capitalize } from '@/lib/string/capitalize'

import { CustomCard } from '../../card'

export interface TableItem {
	id: string
	[key: string]: string | number | boolean | undefined | string[]
}

export interface ColumnProps {
	name: string
	uid: string
	sortable?: boolean
	render?: (item: TableItem) => React.ReactNode
	align?: 'start' | 'center' | 'end'
}

export interface DataTableProps {
	data: TableItem[]
	columns: ColumnProps[]
	initialVisibleColumns?: string[]
	initialSort?: SortDescriptor
	searchPlaceholder?: string
	rowsPerPageOptions?: number[]
	defaultRowsPerPage?: number
	title: string
	description?: string
	createLink: string
}

export function DataTable({
	data,
	columns,
	initialVisibleColumns = columns.map(c => c.uid),
	initialSort,
	searchPlaceholder = 'Поиск...',
	rowsPerPageOptions = [10, 25, 50],
	defaultRowsPerPage = rowsPerPageOptions[0],
	title,
	description,
	createLink
}: DataTableProps) {
	const router = useRouter()
	const [filterValue, setFilterValue] = React.useState('')
	const [visibleColumns, setVisibleColumns] = React.useState<Selection>(
		new Set(initialVisibleColumns)
	)
	const [rowsPerPage, setRowsPerPage] = React.useState(defaultRowsPerPage)
	const [sortDescriptor, setSortDescriptor] = React.useState<
		SortDescriptor | undefined
	>(initialSort)
	const [page, setPage] = React.useState(1)

	const filteredItems = React.useMemo(() => {
		if (!filterValue) return data
		const lowerFilter = filterValue.toLowerCase()
		return data.filter(item =>
			columns.some(column => {
				const value = item[column.uid]
				return (
					typeof value === 'string' && value.toLowerCase().includes(lowerFilter)
				)
			})
		)
	}, [data, filterValue, columns])

	const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1

	const sortedItems = React.useMemo(() => {
		if (!sortDescriptor || !sortDescriptor.column) return filteredItems
		return [...filteredItems].sort((a, b) => {
			const first = a[sortDescriptor.column]
			const second = b[sortDescriptor.column]
			let cmp
			if (typeof first === 'number' && typeof second === 'number') {
				cmp = first - second
			} else {
				cmp = String(first).localeCompare(String(second))
			}
			return sortDescriptor.direction === 'descending' ? -cmp : cmp
		})
	}, [filteredItems, sortDescriptor])

	const items = React.useMemo(() => {
		const start = (page - 1) * rowsPerPage
		const end = start + rowsPerPage
		return sortedItems.slice(start, end)
	}, [page, sortedItems, rowsPerPage])

	const renderCell = React.useCallback(
		(item: TableItem, columnKey: React.Key) => {
			const column = columns.find(c => c.uid === columnKey)
			if (column?.render) {
				return column.render(item)
			}
			const key =
				typeof columnKey === 'bigint' ? columnKey.toString() : columnKey
			return item[key]
		},
		[columns]
	)

	const headerColumns = React.useMemo(() => {
		if (visibleColumns === 'all') return columns
		return columns.filter(column => visibleColumns.has(column.uid))
	}, [columns, visibleColumns])

	const onSearchChange = (value: string) => {
		setFilterValue(value)
		if (value) setPage(1)
	}

	const onClear = () => {
		setFilterValue('')
		setPage(1)
	}

	const onRowsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setRowsPerPage(Number(e.target.value))
		setPage(1)
	}

	const topContent = React.useMemo(
		() => (
			<CustomCard className='flex flex-col shrink-0'>
				<CardHeader className='grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-[1fr_auto]'>
					<div>
						<h1 className='text-xl font-bold'>
							{title} ({data.length})
						</h1>
						<h2 className='text-sm text-muted-foreground'>{description}</h2>
					</div>
					<Button
						startContent={<PlusIcon className='size-5' />}
						color='primary'
						className='w-full sm:w-auto'
						onPress={() => router.push(createLink)}
					>
						Создать
					</Button>
				</CardHeader>
				<CardBody className='grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-[1fr_auto]'>
					<Input
						isClearable
						className='w-full'
						placeholder={searchPlaceholder}
						startContent={
							<MagnifyingGlassIcon className='size-5 text-muted-foreground' />
						}
						value={filterValue}
						onClear={onClear}
						onValueChange={onSearchChange}
					/>

					<div className='flex gap-2 justify-end'>
						<Dropdown>
							<DropdownTrigger>
								<Button variant='flat'>
									{'Товаров на странице: '}
									{rowsPerPage}
								</Button>
							</DropdownTrigger>
							<DropdownMenu
								variant='flat'
								aria-label='Rows per page'
								selectionMode='single'
								selectedKeys={[String(rowsPerPage)]}
								onAction={key => {
									const value = Number(key)
									setRowsPerPage(value)
									onRowsPerPageChange({
										target: { value: String(value) }
									} as React.ChangeEvent<HTMLSelectElement>)
								}}
							>
								{rowsPerPageOptions.map(option => (
									<DropdownItem key={option} textValue={String(option)}>
										{option}
									</DropdownItem>
								))}
							</DropdownMenu>
						</Dropdown>
						<Dropdown>
							<DropdownTrigger>
								<Button
									endContent={<ChevronDownIcon className='size-5' />}
									variant='flat'
								>
									Колонки
								</Button>
							</DropdownTrigger>
							<DropdownMenu
								variant='flat'
								disallowEmptySelection
								aria-label='Table Columns'
								closeOnSelect={false}
								selectedKeys={visibleColumns}
								selectionMode='multiple'
								onSelectionChange={setVisibleColumns}
							>
								{columns.map(column => (
									<DropdownItem
										key={column.uid}
										className='capitalize'
										textValue={column.name}
									>
										{capitalize(column.name)}
									</DropdownItem>
								))}
							</DropdownMenu>
						</Dropdown>
					</div>
				</CardBody>
			</CustomCard>
		),
		[
			columns,
			filterValue,
			visibleColumns,
			searchPlaceholder,
			rowsPerPageOptions,
			rowsPerPage,
			data.length,
			title,
			description,
			createLink,
			router
		]
	)

	const bottomContent = React.useMemo(
		() => (
			<div className='flex justify-center'>
				<Pagination
					isCompact
					showControls
					showShadow
					color='primary'
					page={page}
					total={pages}
					onChange={setPage}
				/>
			</div>
		),
		[page, pages]
	)

	return (
		<div className='flex flex-col h-full w-full gap-4'>
			{topContent}
			<Table
				isHeaderSticky
				aria-label='Data table'
				className='flex-1 min-h-0'
				classNames={{
					wrapper: 'h-full overflow-auto rounded-2xl shadow-sm',
					th: 'bg-muted/60 backdrop-blur-sm'
				}}
				sortDescriptor={sortDescriptor}
				onSortChange={setSortDescriptor}
			>
				<TableHeader columns={headerColumns}>
					{column => (
						<TableColumn
							key={column.uid}
							align={column.align || 'start'}
							allowsSorting={column.sortable}
						>
							{column.name}
						</TableColumn>
					)}
				</TableHeader>
				<TableBody emptyContent={'Нет данных'} items={items}>
					{item => (
						<TableRow key={item.id}>
							{columnKey => (
								<TableCell className='font-medium break-words'>
									{renderCell(item, columnKey)}
								</TableCell>
							)}
						</TableRow>
					)}
				</TableBody>
			</Table>

			<div className='flex-shrink-0'>{bottomContent}</div>
		</div>
	)
}
