import { ArrowLeftIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Button, CardBody, Form, Input } from '@heroui/react'
import { useRouter } from 'next/navigation'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { DASHBOARD_URL } from '@/config/url.config'

import { useCreateMaterial } from '@/hooks/queries/materials/useCreateMaterial'
import { useDeleteMaterial } from '@/hooks/queries/materials/useDeleteMaterial'
import { useUpdateMaterial } from '@/hooks/queries/materials/useUpdateMaterial'
import { useConfirm } from '@/hooks/useConfirm'

import { IMaterial, IMaterialInput } from '@/shared/types/material.interface'

import { CustomCard } from '../card'

interface MaterialFormProps {
	material?: IMaterial
}

export function MaterialForm({ material }: MaterialFormProps) {
	const router = useRouter()
	const { createMaterial, isLoadingCreate } = useCreateMaterial()
	const { updateMaterial, isLoadingUpdate } = useUpdateMaterial()
	const { deleteMaterial, isLoadingDelete } = useDeleteMaterial()
	const confirm = useConfirm()

	const form = useForm<IMaterialInput>({
		mode: 'onChange',
		values: {
			name: material?.name ?? ''
		}
	})

	const onSubmit: SubmitHandler<IMaterialInput> = data => {
		if (material) updateMaterial(data)
		else createMaterial(data)
	}

	const handleDelete = async () => {
		if (!material) return
		const isConfirmed = await confirm({
			title: 'Удалить материал?',
			description: `Вы уверены, что хотите удалить материал "${material.name}"? Это действие необратимо.`
		})
		if (isConfirmed) {
			deleteMaterial(material.id)
		}
	}

	const title = material ? 'Редактировать материал' : 'Создать новый материал'
	const description = material
		? 'Вы можете изменить материал'
		: 'Вы можете создать новый материал'

	return (
		<Form className='gap-4' onSubmit={form.handleSubmit(onSubmit)}>
			<CustomCard className='w-full'>
				<CardBody className='flex flex-row items-center gap-3'>
					<Button
						variant='flat'
						isIconOnly
						onPress={() => router.push(DASHBOARD_URL.materials())}
					>
						<ArrowLeftIcon className='size-5' />
					</Button>
					<div>
						<h1 className='text-xl font-bold'>{title}</h1>
						<h2 className='text-sm text-muted-foreground'>{description}</h2>
					</div>
					<div className='flex gap-3 ml-auto'>
						{material && (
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

			<CustomCard className='w-full'>
				<CardBody className='flex flex-col gap-4'>
					<div>
						<h2 className='text-lg font-bold'>Информация о материале</h2>
						<h3 className='text-sm text-muted-foreground'>
							Введите информацию о материале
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
		</Form>
	)
}
