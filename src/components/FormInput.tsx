import type { InputHTMLAttributes } from 'react'


interface Props extends InputHTMLAttributes<HTMLInputElement> {
label: string
hint?: string
error?: string
}


export default function FormInput({ label, hint, error, ...rest }: Props) {
const id = rest.id || rest.name
return (
<div className="mb-4">
<label htmlFor={id} className="label">{label}</label>
<input id={id} className={`input ${error ? 'border-red-400' : ''}`} {...rest} />
{hint && !error && <p className="helper mt-1">{hint}</p>}
{error && <p className="text-xs text-red-600 mt-1">{error}</p>}
</div>
)
}