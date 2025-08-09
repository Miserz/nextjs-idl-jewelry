import { PropsWithChildren } from 'react'

import { Header } from './header/Header'
import { Sidebar } from './sidebar/Sidebar'

export function DashboardLayout({ children }: PropsWithChildren<unknown>) {
	return (
		<div className='h-screen flex w-full'>
			<div className='hidden lg:flex'>
				<Sidebar />
			</div>
			<div className='flex flex-col w-full min-w-0'>
				<Header />
				<main className='h-full w-full p-4'>{children}</main>
			</div>
		</div>
	)
}
