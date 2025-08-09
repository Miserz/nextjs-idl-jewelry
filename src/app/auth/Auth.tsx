'use client'

import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Form
} from '@heroui/react'
import { useState } from 'react'

import { AuthFields } from './AuthFields'
import { Social } from './Social'
import { useAuthForm } from './useAuthForm'

export function Auth() {
	const [isReg, setIsReg] = useState(false)

	const { onSubmit, form, isPending } = useAuthForm(isReg)
	return (
		<div className='min-h-screen flex items-center justify-center'>
			<Card className='p-6 flex flex-col items-center justify-center w-[380px]'>
				<CardHeader className="rounded-none">
					<h3 className='w-full text-center pb-5 text-3xl font-bold'>{isReg ? 'Создать аккаунт' : 'Войти в аккаунт'}</h3>
				</CardHeader>
				<CardBody className='p-0 overflow-visible'>
					<Form className="space-y-3 overflow-visible" onSubmit={form.handleSubmit(onSubmit)}>
						<AuthFields form={form} isPending={isPending} isReg={isReg} />

						<Button className="w-full" color='primary' type='submit' isLoading={isPending}>
							Продолжить
						</Button>
					</Form>
					<Social />
				</CardBody>
				<CardFooter className="p-0 mt-4 text-sm text-muted-foreground rounded-none">
					{isReg ? 'Уже есть аккаунт? ' : 'Еще нет аккаунта?'}
					<button
						className='ml-1 cursor-pointer text-primary'
						onClick={() => setIsReg(!isReg)}
					>
						{isReg ? 'Войти' : 'Создать'}
					</button>
				</CardFooter>
			</Card>
		</div>
	)
}
