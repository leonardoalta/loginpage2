import { Link } from 'react-router-dom'
import FormInput from '../components/FormInput'
import PasswordInput from '../components/PasswordInput'


export default function Login() {
return (
<form className="space-y-4" onSubmit={(e) => { e.preventDefault() }}>
<div>
<h2 className="text-2xl font-bold text-slate-900">Iniciar sesión</h2>
<p className="text-sm text-slate-500">Accede con tu correo y contraseña.</p>
</div>


<FormInput label="Correo" name="email" type="email" placeholder="tu@correo.com" autoComplete="email" />
<PasswordInput label="Contraseña" name="password" placeholder="••••••••" autoComplete="current-password" />


<button className="btn btn-primary w-full" type="submit">Entrar</button>


<div className="flex items-center justify-between text-sm">
<Link to="/register" className="text-brand-700 hover:underline">Crear cuenta</Link>
<Link to="/verify-otp" className="text-slate-500 hover:underline">Tengo un código OTP</Link>
</div>
</form>
)
}