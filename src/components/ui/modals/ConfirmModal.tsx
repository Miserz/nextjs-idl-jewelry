import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader
} from '@heroui/react'
import { ReactNode } from "react"

interface ConfirmModalProps {
	isOpen: boolean
	onOpenChange: (isOpen: boolean) => void
	onConfirm: () => void
	onCancel: () => void
	title?: string
	description?: ReactNode
}

export function ConfirmModal({
	isOpen,
	onOpenChange,
	onConfirm,
	onCancel,
	title = 'Вы уверены?',
	description = 'Это действие нельзя будет отменить'
}: ConfirmModalProps) {
	return (
		<Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop='blur'>
			<ModalContent>
				<ModalHeader>{title}</ModalHeader>
				<ModalBody>{description}</ModalBody>
				<ModalFooter>
					<Button variant='light' onPress={onCancel}>
						Закрыть
					</Button>
					<Button color='primary' onPress={onConfirm}>
						Продолжить
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
