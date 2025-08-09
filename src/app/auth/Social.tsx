'use client'

import { Button } from '@heroui/react'
import { useRouter } from 'next/navigation'

import { SERVER_URL } from '@/config/api.config'

export function Social() {
	const router = useRouter()

	return (
		<div className="w-full mt-5">
			<Button
				className="w-full text-primary"
				color='primary'
				variant='flat'
				onPress={() => router.push(`${SERVER_URL}/auth/vkontakte`)}
			>
				Продолжить через ВК
			</Button>
		</div>
	)
}
