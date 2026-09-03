export function FooterLink({ href, label }) {
  return (
    <li>
      <a
        href={href}
        className='group inline-flex items-center gap-1.5 font-sans text-sm text-white/55 transition-colors hover:text-white'
      >
        <span className='h-px w-0 bg-[#FFC900] transition-all duration-300 group-hover:w-3' />
        {label}
      </a>
    </li>
  )
}
