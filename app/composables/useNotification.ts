import { ref } from 'vue';

type NotificationOptions = {
	title: string;
	description?: string;
	color?: string;
	icon?: string;
	time?: number;
};

type NotificationState = {
	visible: boolean;
	title: string;
	description: string;
	color: string;
	icon: string;
};

// Estado global compartilhado
const alert = ref<NotificationState>({
	visible: false,
	title: '',
	description: '',
	color: 'primary',
	icon: 'i-heroicons-command-line',
});

// Composable para gerenciar o estado do alerta
export function useNotification() {
	const showAlert = ({
		title,
		description,
		color = 'primary',
		icon = 'i-heroicons-command-line',
		time = 7000,
	}: NotificationOptions) => {
		alert.value = {
			visible: true,
			title,
			description: description ?? '',
			color,
			icon,
		};

		setTimeout(() => {
			alert.value.visible = false;
		}, time);
	};

	const hideAlert = () => {
		alert.value.visible = false;
	};

	return {
		alert,
		showAlert,
		hideAlert,
	};
}
