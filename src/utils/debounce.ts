type DebounceProps<T extends (...args: any[]) => void> = {
	callback: T;
	delay?: number;
};

export const debounce = <T extends (...args: any[]) => void>({
	callback,
	delay = 700,
}: DebounceProps<T>) => {
	let timer: NodeJS.Timeout;

	return (...args: Parameters<T>) => {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			callback(...args);
		}, delay);
	};
};
