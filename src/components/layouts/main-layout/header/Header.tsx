import { ContainerForeground } from '@/components/ui/container'

import { Logo } from './logo/Logo'
import { NavigationButtons } from './navigation/NavigationButtons'
import { NavigationLinks } from './navigation/NavigationLinks'

export function Header() {
	return (
		<header className='fixed w-full top-0 py-2 z-99'>
			<ContainerForeground>
				<div className='flex items-center justify-between p-1 rounded-full bg-card/20 backdrop-blur-2xl h-[50px]'>
					<div className='flex justify-start w-full ml-3'>
						<Logo />
					</div>
					<NavigationLinks />
					<NavigationButtons />
				</div>
			</ContainerForeground>
		</header>
	)
}
