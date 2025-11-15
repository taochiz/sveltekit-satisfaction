<script>
	import { addComma } from '$lib/utils.js';

	export let id = '';
	export let name = '';
	export let label = '';
	export let placeholder = '';
	export let required = false;
	export let inputClass = '';
	export let rows = 3;
	export let value = '';
	export let maxlength = 0;
	export let isMaxlength = false;

	const onInput = (e) => {
		if (isMaxlength && maxlength > 0) {
			const inputValue = e.target.value;
			if (inputValue.length > maxlength) {
				value = inputValue.substring(0, maxlength);
			} else {
				value = inputValue;
			}
		}
	};

	const onPaste = (e) => {
		if (!isMaxlength || maxlength <= 0) return;

		const pasted = e.clipboardData.getData('text');
		const currentValue = value;
		const selectionStart = e.target.selectionStart;
		const selectionEnd = e.target.selectionEnd;

		const before = currentValue.slice(0, selectionStart);
		const after = currentValue.slice(selectionEnd);
		const newValue = before + pasted + after;

		if (newValue.length > maxlength) {
			e.preventDefault();

			const allowedPasteLength = maxlength - before.length - after.length;
			const trimmedPaste = pasted.substring(0, allowedPasteLength);

			value = before + trimmedPaste + after;

			requestAnimationFrame(() => {
				e.target.selectionStart = e.target.selectionEnd = (before + trimmedPaste).length;
			});
		}
	};
</script>

<div class={$$props.class}>
	{#if label}
		<label for={id} class="mb-2 block text-sm font-medium text-gray-900">
			{label}
		</label>
	{/if}
	<textarea
		{id}
		{name}
		{placeholder}
		{required}
		{rows}
		class={`block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 ${inputClass}`}
		bind:value
		on:input={onInput}
		on:paste={onPaste}
		maxlength={isMaxlength ? maxlength : undefined}
	>
	</textarea>
	{#if isMaxlength}
		<div class="text-right text-xs text-gray-400">
			{addComma(value.length)}/{addComma(maxlength)}
		</div>
	{/if}
</div>
