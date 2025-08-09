import { FC, SVGProps } from 'react'

export interface IMenuItem {
	icon?: FC<SVGProps<SVGSVGElement>>
	value?: string
	link: string
}

export interface IMenuDashboardItem extends IMenuItem {
	addLink?: string
}
