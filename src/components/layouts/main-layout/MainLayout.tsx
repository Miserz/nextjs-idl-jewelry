import { PropsWithChildren } from 'react'

import { ContainerBackground } from '@/components/ui/container'

import { Footer } from './footer/Footer'
import { Header } from './header/Header'

export function MainLayout({ children }: PropsWithChildren<unknown>) {
	return (
		<div className='min-h-screen flex flex-col'>
			<Header />
			<ContainerBackground className="flex-1">
				<main>{children}</main>
			</ContainerBackground>
			<Footer />
		</div>
	)
}
