'use client'

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { Input } from '@heroui/react'
import { useState } from 'react'

import { Logo } from '../../main-layout/header/logo/Logo'

import { UserMenu } from './UserMenu'
import { Navigation } from './navigation/Navigation'

export function Sidebar() {
	const [searchTerm, setSearchTerm] = useState('')

	return (
		<div className='flex h-full min-w-65 flex-col p-5 bg-white shadow-sm gap-y-4'>
			<Logo />
			<Input
				isClearable
				startContent={
					<MagnifyingGlassIcon className='size-5 text-muted-foreground' />
				}
				placeholder='Поиск...'
				value={searchTerm}
				onChange={e => setSearchTerm(e.target.value)}
				onClear={() => setSearchTerm('')}
			/>
			<Navigation searchTerm={searchTerm} />
			<UserMenu />
		</div>
	)
}
