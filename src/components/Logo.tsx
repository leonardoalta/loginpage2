interface Props { className?: string }
export default function Logo({ className = '' }: Props) {
return (
<div className={`flex items-center gap-3 ${className}`} aria-label="Brand">
<div className="h-9 w-9 rounded-xl bg-brand-100 text-brand-700 grid place-items-center font-black border border-brand-200">A</div>
<span className="text-xl font-extrabold tracking-tight text-slate-900">AuroraAuth</span>
</div>
)
}