import { tick } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';

const portMap = new SvelteMap<string, HTMLElement>();

export function portal(node: HTMLElement, id = 'default') {
	const key = `$$portal.${id}`;
	if (portMap.has(key)) throw `duplicate portal key "${id}"`;
	else portMap.set(key, node);
	return {
		destroy: portMap.delete.bind(portMap, key)
	};
}

export function transport(node: HTMLElement, id = 'default') {
	let destroy: (() => void) | undefined;
	const key = `$$portal.${id}`;
	if (!portMap.has(key))
		tick().then(() => {
			destroy = mount(node, key);
		});
	else destroy = mount(node, key);
	return {
		destroy: () => destroy?.()
	};
}

function mount(node: HTMLElement, key: string) {
	if (!portMap.has(key)) throw new Error(`unknown portal ${key}`);
	const host = portMap.get(key)!;
	host.insertBefore(node, null);
	return () => host.contains(node) && host.removeChild(node);
}
