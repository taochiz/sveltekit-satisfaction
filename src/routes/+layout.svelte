<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';

	let { children } = $props();

	const theme = {
		'--bg-color-satisfaction-score-label-active': '#4BB769',
		'--text-color-satisfaction-score-label-active': '#FFFFFF',
		'--bg-color-btn-submit-from': '#4BB769',
		'--bg-color-btn-submit-to': '#4BB769',
		'--text-color-btn-submit': '#FFFFFF',
		'--bg-gradient-from': '#4BB769',
		'--bg-gradient-to': '#4BB769'
	};

	onMount(async () => {
		for (const [key, value] of Object.entries(theme)) {
			document.documentElement.style.setProperty(key, value as string);
		}
	});
</script>

<div id="layout" class="layout">
	<header>Satisfaction</header>
	<main>
		{@render children()}
	</main>
</div>
