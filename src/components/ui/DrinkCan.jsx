import { useId } from 'react'

export function DrinkCan({ flavor: f, className }) {
	const id = useId()
	const body = `${id}-body`
	const metal = `${id}-metal`

	return (
		<svg
			viewBox='0 0 120 280'
			aria-hidden='true'
			className={className}
			style={{ filter: `drop-shadow(0 18px 28px ${f.glow}66)` }}
		>
			<defs>
				<linearGradient id={body} x1='0' x2='1'>
					<stop offset='0' stopColor='#000' stopOpacity='0.55' />
					<stop offset='0.28' stopColor='#fff' stopOpacity='0.3' />
					<stop offset='0.55' stopColor='#fff' stopOpacity='0' />
					<stop offset='1' stopColor='#000' stopOpacity='0.6' />
				</linearGradient>
				<linearGradient id={metal} x1='0' x2='1'>
					<stop offset='0' stopColor='#6b7280' />
					<stop offset='0.3' stopColor='#f3f4f6' />
					<stop offset='1' stopColor='#6b7280' />
				</linearGradient>
			</defs>

			<rect x='26' y='4' width='68' height='12' rx='5' fill={`url(#${metal})`} />
			<path d='M26 14 H94 L110 36 H10 Z' fill={`url(#${metal})`} />
			<path d='M10 254 H110 L96 276 H24 Z' fill={`url(#${metal})`} />

			<rect x='10' y='36' width='100' height='218' fill={f.color} />
			<path d='M10 176 L110 120 V152 L10 208 Z' fill='#e5e7eb' opacity='0.9' />
			<rect x='10' y='36' width='100' height='218' fill={`url(#${body})`} />

			<g textAnchor='middle' fill='#fff' className='font-display uppercase'>
				<text x='60' y='78' fontSize='20'>
					Red Bull
				</text>
				<text x='60' y='96' fontSize='9' letterSpacing='2'>
					Energy Drink
				</text>
				<text
					x='60'
					y='232'
					fontSize='15'
					textLength={f.name.length > 9 ? 88 : undefined}
					lengthAdjust='spacingAndGlyphs'
				>
					{f.name}
				</text>
			</g>
		</svg>
	)
}
