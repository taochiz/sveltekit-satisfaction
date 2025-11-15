import { writable } from 'svelte/store';

export const watcher = <T>(initialValue: T, watchFunction: (newValue: T, oldValue: T) => void) => {
	const { subscribe, update } = writable(initialValue);
	return {
		subscribe,
		set: (value: T) => {
			update((oldvalue) => {
				watchFunction(value, oldvalue);
				return value;
			});
		}
	};
};

export const addComma = (value: string | number, toFixed: number | undefined): string | number => {
	if (value) {
		let digi: string | null = null;
		if (typeof value === 'number' && toFixed) value = value.toFixed(toFixed);
		const valueStr = value.toString();
		const valueParts = valueStr.split('.');
		if (valueParts.length > 1) digi = valueParts[1];
		const integerPart = valueParts[0];
		let preDigi = '';
		if (integerPart.substring(0, 1) === '-') preDigi = '-';
		return (
			(preDigi += integerPart.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',')) +
			`${digi ? '.' + digi : ''}`
		);
	} else {
		return value;
	}
};

export const removeTagHTML = (text: string) => {
	if (!text) return '';
	const expression = /<<.*?>>/gm;
	const regexp = new RegExp(expression);
	text = text.replace(/<script.*?<\/script>/gi, '');
	text = text.replace(/<style.*?<\/style>/gi, '');
	text = text.replace(/<iframe.*?<\/iframe>/gi, '');
	text = text.replace(/<textarea.*?<\/textarea>/gi, '');
	text = text.replace(/<[^>]*\/\s?>/gi, '');
	text = text.replace(/<(\\!|hr|img|input|iframe|script|textarea|h1|h2|h3|h4|h5|u|i|strong)/gi, '');
	if (regexp.test(text)) return text;
	return text;
};
