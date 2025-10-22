import { useRef } from 'react'


interface Props { length?: number; label?: string }


export default function OtpInput({ length = 6, label = 'Código OTP' }: Props) {
const inputs = Array.from({ length })
const refs = useRef<HTMLInputElement[]>([])


const onChange = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
const val = e.target.value.replace(/\D/g, '').slice(0, 1)
e.target.value = val
if (val && i < length - 1) refs.current[i + 1]?.focus()
}


const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
if (e.key === 'Backspace' && !((e.target as HTMLInputElement).value) && i > 0) refs.current[i - 1]?.focus()
}


return (
<div className="mb-4">
<label className="label">{label}</label>
<div className="otp-grid" role="group" aria-label={label}>
{inputs.map((_, i) => (
<input
key={i}
inputMode="numeric"
aria-label={`Dígito ${i + 1}`}
maxLength={1}
className="otp-cell"
ref={el => { if (el) refs.current[i] = el }}
onChange={(e) => onChange(i, e)}
onKeyDown={(e) => onKeyDown(i, e)}
/>
))}
</div>
<p className="helper mt-1">Ingresa el código de {length} dígitos enviado a tu correo.</p>
</div>
)
}