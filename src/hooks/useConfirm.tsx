'use client'

import { ReactNode, createContext, useContext, useRef, useState } from 'react'

import { ConfirmModal } from '@/components/ui/modals/ConfirmModal'

interface ConfirmOptions {
	title?: string
	description?: ReactNode
}

type ConfirmFunction = (options?: ConfirmOptions) => Promise<boolean>

const ConfirmContext = createContext<ConfirmFunction | undefined>(undefined)

export function ConfirmProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false)
	const [options, setOptions] = useState<ConfirmOptions>({})

	const promiseRef = useRef<{
		resolve: (value: boolean) => void
	} | null>(null)

	const confirm: ConfirmFunction = (options = {}) => {
		setOptions(options)
		setIsOpen(true)
		return new Promise<boolean>(resolve => {
			promiseRef.current = { resolve }
		})
	}

	const handleClose = () => {
		setIsOpen(false)
	}

	const handleCancel = () => {
		promiseRef.current?.resolve(false)
		handleClose()
	}

	const handleConfirm = () => {
		promiseRef.current?.resolve(true)
		handleClose()
	}

	return (
		<ConfirmContext.Provider value={confirm}>
			{children}
			<ConfirmModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				onConfirm={handleConfirm}
				onCancel={handleCancel}
				title={options.title}
				description={options.description}
			/>
		</ConfirmContext.Provider>
	)
}

export const useConfirm = () => {
	const context = useContext(ConfirmContext)
	if (context === undefined) {
		throw new Error('useConfirm must be used within a ConfirmProvider')
	}
	return context
}
