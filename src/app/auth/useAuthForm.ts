import { addToast } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'

import { PUBLIC_URL } from '@/config/url.config'

import { authService } from '@/services/auth/auth.service'

import { IAuthForm } from '@/shared/types/auth.interface'

export function useAuthForm(isReg: boolean) {
	const router = useRouter()

	const form = useForm<IAuthForm>({
		mode: 'onChange'
	})

	const { mutate, isPending } = useMutation({
		mutationKey: ['auth user'],
		mutationFn: (data: IAuthForm) =>
			authService.main(isReg ? 'register' : 'login', data),
		onSuccess() {
			form.reset()
			addToast({
				title: 'Успех',
				description: 'Вы успешно авторизовались',
				color: 'success'
			})
			router.replace(PUBLIC_URL.home())
		},

		onError(error) {
			if (error.message) {
				addToast({
					title: 'Ошибка',
					description: error.message,
					color: 'danger'
				})
			} else {
				addToast({
					title: 'Ошибка',
					description: 'Что-то пошло не так',
					color: 'danger'
				})
			}
		}
	})

	const onSubmit: SubmitHandler<IAuthForm> = data => {
		mutate(data)
	}

	return { onSubmit, form, isPending }
}
