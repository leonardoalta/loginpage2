import { Link } from 'react-router-dom'
import FormInput from '../components/FormInput'
import PasswordInput from '../components/PasswordInput'


export default function Register() {
return (
<form className="space-y-4" onSubmit={(e) => { e.preventDefault() }}>
<div>
<h2 className="text-2xl font-bold text-slate-900">Crear cuenta</h2>
<p className="text-sm text-slate-500">Regístrate para continuar.</p>
</div>


<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<FormInput label="Nombre" name="firstName" placeholder="Ana" autoComplete="given-name" />
<FormInput label="Apellidos" name="lastName" placeholder="García López" autoComplete="family-name" />
</div>
<FormInput label="Correo" name="email" type="email" placeholder="ana@example.com" autoComplete="email" />
<PasswordInput label="Contraseña" name="password" placeholder="Mínimo 8 caracteres" autoComplete="new-password" />


<button className="btn btn-primary w-full" type="submit">Crear cuenta</button>


<div className="text-sm text-center">
¿Ya tienes cuenta? <Link to="/login" className="text-brand-700 hover:underline">Inicia sesión</Link>
</div>
</form>
)
}