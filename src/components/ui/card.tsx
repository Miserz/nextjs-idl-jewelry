'use client'

import { Card, CardProps } from '@heroui/react'
import { PropsWithChildren } from 'react'

export function CustomCard({
	children,
	...props
}: PropsWithChildren<CardProps>) {
	return (
		<Card className='shadow-sm rounded-2xl' {...props}>
			{children}
		</Card>
	)
}
