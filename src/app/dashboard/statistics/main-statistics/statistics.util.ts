import {
	ArchiveBoxIcon,
	CurrencyDollarIcon,
	ShoppingCartIcon,
	UserIcon
} from '@heroicons/react/24/outline'
import { FC, SVGProps } from 'react'

export function getIcon(id: number): FC<SVGProps<SVGSVGElement>> {
	switch (id) {
		case 1:
		default:
			return CurrencyDollarIcon
		case 2:
			return ArchiveBoxIcon
		case 3:
			return ShoppingCartIcon
		case 4:
			return UserIcon
	}
}
