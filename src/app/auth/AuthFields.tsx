import { Input } from '@heroui/react'
import { Controller, UseFormReturn } from 'react-hook-form'

import { validEmail } from '@/shared/regex'
import { IAuthForm } from '@/shared/types/auth.interface'

interface AuthFIeldsProps {
	form: UseFormReturn<IAuthForm>
	isPending: boolean
	isReg?: boolean
}

export function AuthFields({
	form,
	isPending,
	isReg = false
}: AuthFIeldsProps) {
	return (
		<>
			{isReg && (
				<Controller
					control={form.control}
					name='name'
					rules={{
						required: 'Имя обязательно'
					}}
					render={({ field, fieldState: { invalid, error } }) => (
						<Input
							isRequired
							errorMessage={error?.message}
							validationBehavior='aria'
							isInvalid={invalid}
							label='Имя'
							disabled={isPending}
							{...field}
						/>
					)}
				/>
			)}
			<Controller
				control={form.control}
				name='email'
				rules={{
					required: 'Почта обязательно',
					pattern: {
						value: validEmail,
						message: 'Введите корректную почту'
					}
				}}
				render={({ field, fieldState: { invalid, error } }) => (
					<Input
						type='email'
						isRequired
						errorMessage={error?.message}
						validationBehavior='aria'
						isInvalid={invalid}
						label='Почта'
						disabled={isPending}
						{...field}
					/>
				)}
			/>
			<Controller
				control={form.control}
				name='password'
				rules={{
					required: 'Пароль обязателен',
					minLength: {
						value: 6,
						message: 'Минимум 6 символов'
					}
				}}
				render={({ field, fieldState: { invalid, error } }) => (
					<Input
						type='password'
						isRequired
						errorMessage={error?.message}
						validationBehavior='aria'
						isInvalid={invalid}
						label='Пароль'
						disabled={isPending}
						{...field}
					/>
				)}
			/>
		</>
	)
}
