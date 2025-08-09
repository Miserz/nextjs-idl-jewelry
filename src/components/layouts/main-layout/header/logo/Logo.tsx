import Image from 'next/image'
import Link from 'next/link'

import { PUBLIC_URL } from '@/config/url.config'

import { SITE_NAME } from '@/constants/seo.constants'

export function Logo() {
	return (
		<Link
			href={PUBLIC_URL.home()}
			className='hover:opacity-75 transition-opacity'
		>
			<Image
				src='/images/logo.svg'
				alt={SITE_NAME}
				width={191}
				height={27}
				priority
			/>
		</Link>
	)
}
