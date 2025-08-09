import { ArrowLeftIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Button, CardBody, Form, Input } from '@heroui/react'
import { useRouter } from 'next/navigation'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { DASHBOARD_URL } from '@/config/url.config'

import { useCreateCategory } from '@/hooks/queries/categories/useCreateCategory'
import { useDeleteCategory } from '@/hooks/queries/categories/useDeleteCategory'
import { useUpdateCategory } from '@/hooks/queries/categories/useUpdateCategory'
import { useDeleteFiles } from '@/hooks/queries/files/useDeleteFiles'
import { useUpload } from '@/hooks/queries/files/useUpload'
import { useConfirm } from '@/hooks/useConfirm'
import { useImageManager } from '@/hooks/useImageManager'

import { ICategory, ICategoryInput } from '@/shared/types/category.interface'

import { CustomCard } from '../../card'

import { CategoryPreview } from './CategoryPreview'

interface CategoryFormProps {
	category?: ICategory
}

export function CategoryForm({ category }: CategoryFormProps) {
	const router = useRouter()
	const { createCategory, isLoadingCreate } = useCreateCategory()
	const { updateCategory, isLoadingUpdate } = useUpdateCategory()
	const { deleteCategory, isLoadingDelete } = useDeleteCategory()
	const { upload, isUploading } = useUpload()
	const { deleteFiles, isDeleting } = useDeleteFiles()
	const confirm = useConfirm()

	const { images, previews, addFiles, deletedServerUrls } = useImageManager({
		initialUrls: category?.image ? [category.image] : [],
		isSingle: true
	})

	const form = useForm<ICategoryInput>({
		mode: 'onChange',
		values: {
			image: category?.image ?? '',
			name: category?.name ?? ''
		}
	})

	const categoryName = form.watch('name')

	const onSubmit: SubmitHandler<ICategoryInput> = async data => {
		if (category && deletedServerUrls.length > 0) {
			await deleteFiles(deletedServerUrls)
		}

		const newFileToUpload = images.find(img => img.type === 'new')?.file
		const existingImageUrl = images.find(img => img.type === 'existing')?.url
		let finalImageUrl = existingImageUrl || ''

		if (newFileToUpload) {
			const uploadedUrls = await upload([newFileToUpload], 'categories')
			if (uploadedUrls.length > 0) {
				finalImageUrl = uploadedUrls[0]
			}
		}

		const payload = { ...data, image: finalImageUrl }

		if (category) updateCategory(payload)
		else createCategory(payload)
	}

	const handleDelete = async () => {
		if (!category) return
		const isConfirmed = await confirm({
			title: 'Удалить категорию?',
			description: `Вы уверены, что хотите удалить категорию "${category.name}"? Это действие необратимо.`
		})
		if (isConfirmed) {
			deleteCategory(category.id)
		}
	}

	const title = category ? 'Редактировать категорию' : 'Создать новую категорию'
	const description = category
		? 'Вы можете изменить категорию'
		: 'Вы можете создать новую категорию'

	return (
		<Form className='gap-4' onSubmit={form.handleSubmit(onSubmit)}>
			<CustomCard className='w-full'>
				<CardBody className='flex flex-row items-center gap-3'>
					<Button
						variant='flat'
						isIconOnly
						onPress={() => router.push(DASHBOARD_URL.categories())}
					>
						<ArrowLeftIcon className='size-5' />
					</Button>
					<div>
						<h1 className='text-xl font-bold'>{title}</h1>
						<h2 className='text-sm text-muted-foreground'>{description}</h2>
					</div>
					<div className='flex gap-3 ml-auto'>
						{category && (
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
							<h2 className='text-lg font-bold'>Картинка категории</h2>
							<h3 className='text-sm text-muted-foreground'>
								Загрузите картинку для категории
							</h3>
						</div>
						<Controller
							control={form.control}
							name='image'
							rules={{
								validate: () => previews.length > 0 || 'Загрузите изображение'
							}}
							render={({ fieldState: { invalid } }) => (
								<CategoryPreview
									isInvalid={invalid}
									disabled={
										isLoadingCreate ||
										isLoadingUpdate ||
										isUploading ||
										isDeleting
									}
									previews={previews}
									onSelect={addFiles}
									name={categoryName}
								/>
							)}
						/>
					</CardBody>
				</CustomCard>
				<CustomCard className='w-full h-fit'>
					<CardBody className='flex flex-col gap-4'>
						<div>
							<h2 className='text-lg font-bold'>Информация о категории</h2>
							<h3 className='text-sm text-muted-foreground'>
								Введите информацию о категории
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
									label='Название'
									disabled={isLoadingCreate || isLoadingUpdate}
									{...field}
								/>
							)}
						/>
					</CardBody>
				</CustomCard>
			</div>
		</Form>
	)
}
