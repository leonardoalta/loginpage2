import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import OtpInput from '../components/OtpInput'


export default function VerifyOtp() {
const [canResend, setCanResend] = useState(false)
const [secondsLeft, setSecondsLeft] = useState(30)


useEffect(() => {
setCanResend(false)
setSecondsLeft(30)
const tick = setInterval(() => {
setSecondsLeft((s) => {
if (s <= 1) { clearInterval(tick); setCanResend(true); return 0 }
return s - 1
})
}, 1000)
return () => clearInterval(tick)
}, [])


return (
<form className="space-y-4" onSubmit={(e) => { e.preventDefault() }}>
<div>
<h2 className="text-2xl font-bold text-slate-900">Verificar código</h2>
<p className="text-sm text-slate-500">Introduce el código que enviamos a tu correo.</p>
</div>


<OtpInput length={6} />


<button className="btn btn-primary w-full" type="submit">Verificar</button>


<div className="flex items-center justify-between text-sm">
<Link to="/login" className="text-slate-500 hover:underline">Regresar</Link>
<button type="button" disabled={!canResend} className="btn btn-ghost disabled:opacity-40">
{canResend ? 'Reenviar código' : `Reenviar en ${secondsLeft}s`}
</button>
</div>
</form>
)
}