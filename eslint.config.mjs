// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
	rules: {
		'unicorn/filename-case': 'off',
		'vue/multi-word-component-names': 'off',
	},
});
