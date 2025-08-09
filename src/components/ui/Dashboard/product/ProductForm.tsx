import { ArrowLeftIcon, TrashIcon } from '@heroicons/react/24/outline'
import {
	Button,
	CardBody,
	Form,
	Input,
	NumberInput,
	Select,
	SelectItem,
	Tab,
	Tabs,
	Textarea
} from '@heroui/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { CustomCard } from '@/components/ui/card'

import { DASHBOARD_URL } from '@/config/url.config'

import { useDeleteFiles } from '@/hooks/queries/files/useDeleteFiles'
import { useUpload } from '@/hooks/queries/files/useUpload'
import { useCreateProduct } from '@/hooks/queries/products/useCreateProduct'
import { useDeleteProduct } from '@/hooks/queries/products/useDeleteProduct'
import { useUpdateProduct } from '@/hooks/queries/products/useUpdateProduct'
import { useConfirm } from '@/hooks/useConfirm'
import { useImageManager } from '@/hooks/useImageManager'

import { ICategory } from '@/shared/types/category.interface'
import { IMaterial } from '@/shared/types/material.interface'
import { IProduct, IProductInput } from '@/shared/types/product.interface'

import { ProductPreviews } from './ProductPreviews'

interface ProductFormProps {
	product?: IProduct
	categories: ICategory[]
	materials: IMaterial[]
}

export function ProductForm({
	product,
	categories,
	materials
}: ProductFormProps) {
	const router = useRouter()
	const { createProduct, isLoadingCreate } = useCreateProduct()
	const { updateProduct, isLoadingUpdate } = useUpdateProduct()
	const { deleteProduct, isLoadingDelete } = useDeleteProduct()
	const { upload, isUploading } = useUpload()
	const { deleteFiles, isDeleting } = useDeleteFiles()
	const confirm = useConfirm()

	const {
		images,
		previews,
		deletedServerUrls,
		addFiles,
		removeImage,
		reorderImages
	} = useImageManager({ initialUrls: product?.images })

	const form = useForm<IProductInput>({
		mode: 'onChange',
		values: {
			name: product?.name || '',
			description: product?.description || '',
			images: product?.images || [],
			price: product?.price || 0,
			discount: product?.discount || 0,
			stock: product?.stock || 0,
			categoryId: product?.category.id || '',
			materials: product?.materials.map(m => m.id) || []
		}
	})

	const [tabKey, setTabKey] = useState<'no-discount' | 'discount'>(
		form.getValues('discount')! > 0 ? 'discount' : 'no-discount'
	)

	useEffect(() => {
		setTabKey(product?.discount ? 'discount' : 'no-discount')
	}, [setTabKey, product?.discount])

	const onSubmit: SubmitHandler<IProductInput> = async data => {
		// 1. Удаляем с сервера отмеченные файлы (только при редактировании)
		if (product && deletedServerUrls.length > 0) {
			await deleteFiles(deletedServerUrls)
		}

		// 2. Выбираем только новые файлы для загрузки на сервер
		const newFilesToUpload = images
			.filter(img => img.type === 'new')
			.map(img => img.file)

		const newlyUploadedUrls =
			newFilesToUpload.length > 0 ? await upload(newFilesToUpload) : []

		// 3. Формируем итоговый массив URL в правильном порядке
		let newUrlIndex = 0
		const finalImageUrls = images.map(img => {
			if (img.type === 'existing') {
				return img.url // Возвращаем старый URL
			}
			// Для нового изображения берем URL из загруженных
			return newlyUploadedUrls[newUrlIndex++]
		})

		// 4. Собираем итоговые данные для отправки
		const payload = {
			...data,
			price: Number(data.price || 0),
			discount: tabKey === 'no-discount' ? 0 : Number(data.discount || 0),
			stock: Number(data.stock || 0),
			images: finalImageUrls
		}

		if (product) updateProduct(payload)
		else createProduct(payload)
	}

	const handleDelete = async () => {
		if (!product) return
		const isConfirmed = await confirm({
			title: 'Удалить товар?',
			description: `Вы уверены, что хотите удалить товар "${product.name}"? Это действие необратимо.`
		})
		if (isConfirmed) {
			deleteProduct(product.id)
		}
	}

	const title = product ? 'Редактировать товар' : 'Создать новый товар'
	const description = product
		? 'Вы можете изменить информацию о товаре'
		: 'Вы можете создать новый товар'

	return (
		<Form className='gap-4' onSubmit={form.handleSubmit(onSubmit)}>
			<CustomCard className='w-full'>
				<CardBody className='flex flex-row items-center gap-3'>
					<Button
						variant='flat'
						isIconOnly
						onPress={() => router.push(DASHBOARD_URL.products())}
					>
						<ArrowLeftIcon className='size-5' />
					</Button>
					<div>
						<h1 className='text-xl font-bold'>{title}</h1>
						<h2 className='text-sm text-muted-foreground'>{description}</h2>
					</div>
					<div className='flex gap-3 ml-auto'>
						{product && (
							<>
								<Button
									isIconOnly
									variant='flat'
									isLoading={isLoadingDelete}
									onPress={handleDelete}
								>
									<TrashIcon className='size-5' />
								</Button>
							</>
						)}
						<Button
							color='primary'
							type='submit'
							isLoading={isLoadingCreate || isLoadingUpdate}
						>
							Сохранить
						</Button>
					</div>
				</CardBody>
			</CustomCard>

			<div className='w-full grid grid-cols-1 md:grid-cols-[auto_1fr] gap-y-4 gap-x-4'>
				<CustomCard className='h-fit'>
					<CardBody className='flex flex-col gap-3'>
						<div>
							<h2 className='text-lg font-bold'>Картинки товара</h2>
							<h3 className='text-sm text-muted-foreground'>
								Загрузите картинки для товара
							</h3>
						</div>
						<Controller
							control={form.control}
							name='images'
							rules={{
								validate: () =>
									previews.length > 0 || 'Загрузите хотя бы одну картинку'
							}}
							render={({ fieldState: { invalid } }) => (
								<ProductPreviews
									isInvalid={invalid}
									disabled={
										isLoadingCreate ||
										isLoadingUpdate ||
										isUploading ||
										isDeleting
									}
									previews={previews}
									onSelect={addFiles}
									onRemove={removeImage}
									onReorder={(oldIndex, newIndex) => {
										reorderImages(oldIndex, newIndex)
										form.trigger('images')
									}}
								/>
							)}
						/>
					</CardBody>
				</CustomCard>
				<CustomCard className='w-full h-fit'>
					<CardBody className='flex flex-col gap-4'>
						<div>
							<h2 className='text-lg font-bold'>Информация о товаре</h2>
							<h3 className='text-sm text-muted-foreground'>
								Введите информацию о товаре
							</h3>
						</div>
						<Controller
							control={form.control}
							name='name'
							rules={{
								required: 'Название обязательно'
							}}
							render={({ field, fieldState: { invalid, error } }) => (
								<Input
									isRequired
									errorMessage={error?.message}
									validationBehavior='aria'
									isInvalid={invalid}
									label='Название товара'
									disabled={isLoadingCreate || isLoadingUpdate}
									{...field}
								/>
							)}
						/>

						<Controller
							control={form.control}
							name='description'
							rules={{
								required: 'Описание обязательно'
							}}
							render={({ field, fieldState: { invalid, error } }) => (
								<Textarea
									isRequired
									errorMessage={error?.message}
									validationBehavior='aria'
									isInvalid={invalid}
									label='Описание товара'
									disabled={isLoadingCreate || isLoadingUpdate}
									{...field}
								/>
							)}
						/>

						<div className='flex gap-4'>
							<Controller
								control={form.control}
								name='categoryId'
								rules={{
									required: 'Категория обязательна'
								}}
								render={({ field, fieldState: { invalid, error } }) => (
									<Select
										isRequired
										label='Категория'
										isInvalid={invalid}
										errorMessage={error?.message}
										disabled={isLoadingCreate || isLoadingUpdate}
										selectedKeys={[field.value]}
										onSelectionChange={keys => {
											const arr =
												typeof keys === 'string' ? [keys] : Array.from(keys)[0]
											field.onChange(arr)
										}}
									>
										{categories.map(category => (
											<SelectItem key={category.id}>{category.name}</SelectItem>
										))}
									</Select>
								)}
							/>
							<Controller
								control={form.control}
								name='materials'
								rules={{
									required: 'Материалы обязательны'
								}}
								render={({ field, fieldState: { invalid, error } }) => (
									<Select
										isRequired
										label='Материалы'
										selectionMode='multiple'
										isInvalid={invalid}
										errorMessage={error?.message}
										disabled={isLoadingCreate || isLoadingUpdate}
										selectedKeys={new Set(field.value)}
										onSelectionChange={keys => {
											const arr =
												typeof keys === 'string' ? [keys] : Array.from(keys)
											field.onChange(arr)
										}}
									>
										{materials.map(material => (
											<SelectItem key={material.id}>{material.name}</SelectItem>
										))}
									</Select>
								)}
							/>
						</div>

						<div className='flex gap-4'>
							<Controller
								control={form.control}
								name='price'
								rules={{
									required: 'Цена обязательна'
								}}
								render={({ field, fieldState: { invalid, error } }) => (
									<NumberInput
										isRequired
										errorMessage={error?.message}
										validationBehavior='aria'
										isInvalid={invalid}
										label='Цена товара'
										disabled={isLoadingCreate || isLoadingUpdate}
										minValue={0}
										formatOptions={{
											useGrouping: false,
											maximumFractionDigits: 0
										}}
										{...field}
									/>
								)}
							/>

							<Controller
								control={form.control}
								name='stock'
								rules={{
									required: 'Наличие обязательно'
								}}
								render={({ field, fieldState: { invalid, error } }) => (
									<NumberInput
										isRequired
										errorMessage={error?.message}
										validationBehavior='aria'
										isInvalid={invalid}
										label='Наличие товара'
										disabled={isLoadingCreate || isLoadingUpdate}
										minValue={0}
										formatOptions={{
											useGrouping: false,
											maximumFractionDigits: 0
										}}
										{...field}
									/>
								)}
							/>
						</div>
						<Tabs
							fullWidth
							color='primary'
							aria-label='Discount options'
							selectedKey={tabKey}
							onSelectionChange={key => {
								const k = key as 'no-discount' | 'discount'
								setTabKey(k)
							}}
							classNames={{
								panel: 'p-0'
							}}
						>
							<Tab key='no-discount' title='Без скидки' />
							<Tab key='discount' title='Скидка %'>
								<Controller
									control={form.control}
									name='discount'
									render={({ field, fieldState: { invalid, error } }) => (
										<NumberInput
											errorMessage={error?.message}
											validationBehavior='aria'
											isInvalid={invalid}
											label='Скидка товара'
											disabled={isLoadingCreate || isLoadingUpdate}
											maxValue={100}
											minValue={0}
											formatOptions={{
												useGrouping: false,
												maximumFractionDigits: 0
											}}
											{...field}
										/>
									)}
								/>
							</Tab>
						</Tabs>
					</CardBody>
				</CustomCard>
			</div>
		</Form>
	)
}
