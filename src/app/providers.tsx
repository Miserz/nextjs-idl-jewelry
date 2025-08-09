'use client'

import { ConfirmProvider } from "@/hooks/useConfirm"
import { HeroUIProvider, ToastProvider } from '@heroui/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PropsWithChildren, useState } from 'react'

export function Providers({ children }: PropsWithChildren) {
	const [client] = useState(
		new QueryClient({
			defaultOptions: {
				queries: {
					refetchOnWindowFocus: false
				}
			}
		})
	)

	return (
		<QueryClientProvider client={client}>
			<HeroUIProvider>
				<ToastProvider placement='top-center' />
				<ConfirmProvider>{children}</ConfirmProvider>
			</HeroUIProvider>
		</QueryClientProvider>
	)
}
