import { untrack } from 'svelte';
import { ZodType } from 'zod';

type Validator<T, F> = (value: T, form: F) => string | undefined;
type ManualValidations<T> = { [key in keyof Partial<T>]: Validator<T[key], T> };

export function useForm<T extends Record<string, unknown>>(data: T, schema?: ZodType | ManualValidations<T>) {
	let form = $state(data);
	let errors = $state<Record<keyof T, string>>({} as Record<keyof T, string>);

	const validate = () => {
		if (!schema) return true;
		let validation = true;

		const _errors: Record<string, string> = {};
		const _data = { ...form };

		if (!('safeParse' in schema)) {
			for (const key of Object.keys(schema)) {
				const validator = schema[key];
				const errorMessage = validator(form[key] as T[string], _data);
				if (errorMessage?.trim()) {
					validation = false;
					_errors[key] = errorMessage;
				}
			}
		} else {
			const result = (schema as ZodType).safeParse(_data);
			if (!result?.success) {
				for (const issue of result.error.issues) {
					const field = issue.path[0].toString();
					_errors[field] = issue.message;
				}
				validation = false;
			}
		}
		errors = _errors as Record<keyof T, string>;

		return validation;
	};
	const reset = () => {
		form = data;
		errors = {} as Record<keyof T, string>;
	};
	const fill = (newData: Partial<T>) => {
		form = { ...form, ...newData };
	};
	const set = (newData: T) => {
		form = { ...newData };
	};

	$effect(() => {
		$state.snapshot(form);
		untrack(() => {
			const _errors = { ...errors };
			Object.keys(form)
				.filter((k) => Boolean(form[k]))
				.forEach((k) => (_errors[k as keyof T] = ''));
			errors = _errors;
		});
	});

	return {
		get data() {
			return form;
		},
		get errors() {
			return errors;
		},
		validate,
		reset,
		fill,
		set
	};
}
