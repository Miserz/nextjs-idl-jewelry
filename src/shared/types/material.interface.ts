export interface IMaterial {
	id: string
	createdAt: string
	name: string
}

export type IMaterialInput = Pick<IMaterial, 'name'>
