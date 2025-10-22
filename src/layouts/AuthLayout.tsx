import { Outlet, Link, useLocation } from 'react-router-dom'
import Logo from '../components/Logo'


export default function AuthLayout() {
const { pathname } = useLocation()
const isLogin = pathname === '/' || pathname.includes('login')


return (
<div className="section">
<div className="grid md:grid-cols-2 gap-8 items-start">
<section className="space-y-4">
<div className="hero">
<div className="hero-bg" />
<div className="hero-inner">
<Logo />
<h1 className="text-3xl md:text-4xl font-extrabold mt-4 tracking-tight text-slate-900">
Accede a tu cuenta
</h1>
<p className="mt-2 text-slate-600 max-w-md">
Interfaz clara y moderna. Lista para integrar MFA/OTP con tu backend.
</p>
</div>
</div>
</section>


<section className="space-y-4">
<div className="flex justify-center">
<div className="tabs">
<Link to="/login" className={`tab ${isLogin ? 'tab-active' : ''}`}>Iniciar sesión</Link>
<Link to="/register" className={`tab ${!isLogin ? 'tab-active' : ''}`}>Crear cuenta</Link>
</div>
</div>
<div className="card">
<Outlet />
<p className="mt-6 text-center text-xs text-slate-500">*UI demo sin lógica — conecta tu API mañana.</p>
</div>
</section>
</div>
</div>
)
}