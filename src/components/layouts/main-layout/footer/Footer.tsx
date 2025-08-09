import { Divider } from '@heroui/react'

import { ContainerBackground } from '@/components/ui/container'

import { NavigationBottom } from './navigation/NavigationBottom'
import { NavigationTop } from './navigation/NavigationTop'

export function Footer() {
	return (
		<footer className='bg-card shadow-sm mt-25'>
			<ContainerBackground>
				<NavigationTop />
				<Divider />
				<NavigationBottom />
			</ContainerBackground>
		</footer>
	)
}
