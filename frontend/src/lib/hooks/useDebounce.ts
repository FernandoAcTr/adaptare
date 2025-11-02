// deno-lint-ignore-file no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useDebounce<T extends (...args: any[]) => void>(func: T, ms = 200) {
	let timer: NodeJS.Timeout | null = null;

	const debounce = (...args: Parameters<T>) => {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => func(...args), ms);
	};

	return debounce;
}
