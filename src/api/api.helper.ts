import { AxiosError } from 'axios'

export const getContentType = () => ({
	'Content-Type': 'application/json'
})

export const errorCatch = (error: unknown): string => {
	const err = error as AxiosError<{ message: string[] | string }>
	const message = err?.response?.data?.message

	return message
		? typeof message === 'object'
			? message[0]
			: message
		: err?.message || 'An unknown error occurred'
}
