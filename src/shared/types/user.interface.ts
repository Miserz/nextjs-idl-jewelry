import { IOrder } from './order.interface'

export enum Role {
	USER = 'USER',
	ADMIN = 'ADMIN'
}

export interface IUser {
	id: string
	name: string
	email: string
	picture: string
	role: Role
	orders: IOrder[]
}
