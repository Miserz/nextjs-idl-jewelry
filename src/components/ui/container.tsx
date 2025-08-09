import { PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface Props {
	className?: string
}

export function ContainerBackground({
	children,
	className
}: PropsWithChildren<Props>) {
	return (
		<div className={cn('mx-auto max-w-[1440px] w-full', className)}>
			{children}
		</div>
	)
}

export function ContainerForeground({
	children,
	className
}: PropsWithChildren<Props>) {
	return (
		<div className={cn('mx-auto max-w-[1194px] w-full', className)}>
			{children}
		</div>
	)
}
