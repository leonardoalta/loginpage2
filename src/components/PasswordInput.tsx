import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'


interface Props extends InputHTMLAttributes<HTMLInputElement> {
label: string
hint?: string
error?: string
}


export default function PasswordInput({ label, hint, error, ...rest }: Props) {
const [show, setShow] = useState(false)
const id = rest.id || rest.name


return (
<div className="mb-4">
<label htmlFor={id} className="label">{label}</label>
<div className="relative">
<input
id={id}
type={show ? 'text' : 'password'}
className={`input pr-20 ${error ? 'border-red-400' : ''}`}
{...rest}
/>
<button
type="button"
onClick={() => setShow(s => !s)}
className="absolute inset-y-0 right-2 my-auto text-xs btn btn-muted px-3 py-1.5"
aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}
>
{show ? 'Ocultar' : 'Ver'}
</button>
</div>
{hint && !error && <p className="helper mt-1">{hint}</p>}
{error && <p className="text-xs text-red-600 mt-1">{error}</p>}
</div>
)
}