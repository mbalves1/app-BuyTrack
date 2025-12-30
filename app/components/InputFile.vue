<template>
	<div class="p-6 max-w-md mx-auto">
		<h1 class="text-xl font-bold mb-4">Leitor de Validade</h1>

		<input
			type="file"
			accept="image/*"
			capture="environment"
			class="mb-4"
			@change="onFileChange"
		/>

		<button
			class="bg-black text-white px-4 py-2 rounded mb-4"
			:disabled="loading || !imageFile"
			@click="processOCR"
		>
			{{ loading ? 'Processando...' : 'Ler validade' }}
		</button>

		<div v-if="validadeEncontrada" class="mt-4">
			<p class="font-semibold">Data encontrada:</p>
			<p class="text-green-600 text-lg">{{ validadeEncontrada }}</p>
		</div>

		<div v-if="erro" class="mt-4 text-red-600">{{ erro }}</div>
	</div>
</template>

<script setup lang="ts">
	import { ref } from 'vue';
	import Tesseract from 'tesseract.js';

	const imageFile = ref<File | null>(null);
	const loading = ref(false);
	const validadeEncontrada = ref<string | null>(null);
	const erro = ref<string | null>(null);

	function onFileChange(event: Event) {
		const target = event.target as HTMLInputElement;
		if (target.files && target.files[0]) {
			imageFile.value = target.files[0];
			validadeEncontrada.value = null;
			erro.value = null;
		}
	}

	function normalizarOCR(texto: string) {
		return texto
			.toUpperCase()
			.replace(/0/g, 'O')
			.replace(/1/g, 'I')
			.replace(/5/g, 'S')
			.replace(/[^A-Z0-9\/\-\s]/g, ' ')
			.replace(/\s+/g, ' ')
			.trim();
	}

	function extrairDatas(texto: string) {
		const datas: string[] = [];

		const regexNumerica = /\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/g;
		let match;
		while ((match = regexNumerica.exec(texto)) !== null) {
			datas.push(match[1] ?? '');
		}

		const regexMesTexto =
			/\b(\d{1,2}\s?(JAN|FEV|MAR|ABR|MAI|JUN|JUL|AGO|SET|OUT|NOV|DEZ)\s?\d{2,4})\b/g;
		while ((match = regexMesTexto.exec(texto)) !== null) {
			datas.push(match[1] ?? '');
		}

		return datas;
	}

	async function processOCR() {
		if (!imageFile.value) return;

		loading.value = true;
		erro.value = null;
		validadeEncontrada.value = null;

		try {
			const { data } = await Tesseract.recognize(imageFile.value, 'por', {
				logger: (m) => console.log(m),
			});

			const texto = normalizarOCR(data.text);

			const datas = extrairDatas(texto);

			if (datas.length > 0) {
				const prioridade = datas.find(
					(d) => texto.includes('VAL ' + d) || texto.includes('VENC ' + d)
				);
				validadeEncontrada.value = (prioridade || datas[0]) ?? '';
			} else {
				erro.value = 'Nenhuma data de vencimento encontrada.';
			}
		} catch (e) {
			console.error(e);
			erro.value = 'Erro ao processar a imagem.';
		} finally {
			loading.value = false;
		}
	}
</script>
