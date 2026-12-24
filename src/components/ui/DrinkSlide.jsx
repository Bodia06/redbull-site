import { ArrowRight, Check } from 'lucide-react'

import { useI18n } from '@/i18n/I18nContext'
import { DrinkCan } from './DrinkCan'

export function DrinkSlide({ flavor: f }) {
	const { t } = useI18n()

	return (
		<div className='mx-auto grid max-w-md grid-cols-1 items-center gap-8 sm:max-w-lg md:max-w-3xl md:grid-cols-2 md:gap-10 lg:gap-14'>
			<div className='flex min-w-0 flex-col items-center gap-3 text-center'>
				<DrinkCan flavor={f} className='mb-3 h-56 w-auto sm:h-64 md:h-72' />
				<span className='font-sans text-[10px] font-bold uppercase tracking-[0.5em] text-white/40 sm:text-[11px]'>
					Red Bull
				</span>
				<h3
					className='max-w-full select-none font-display uppercase leading-[0.8] tracking-tight text-[clamp(2.5rem,12vw,4.25rem)] md:text-[clamp(2.75rem,5.2vw,4.75rem)]'
					style={{
						color: '#f4f5fb',
						WebkitTextStroke: '2px rgba(0,0,0,0.5)',
						textShadow: `4px 4px 0 ${f.color}, 7px 7px 0 rgba(0,0,0,0.3), 0 0 45px ${f.glow}55`,
						transform: 'rotate(-3deg) skewX(-5deg)',
					}}
				>
					{f.name}
				</h3>
			</div>

			<div className='flex min-h-[17.5rem] flex-col items-center justify-center rounded-2xl bg-[#080b1e]/80 p-6 text-center ring-1 ring-inset ring-white/10 sm:min-h-[12.5rem] sm:p-7 md:min-h-[13.5rem] md:items-start md:text-left lg:p-8'>
				<p className='whitespace-nowrap font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#FFC900] sm:text-sm'>
					{f.tag}
				</p>
				<p className='mt-3 flex min-h-[3.5rem] items-center text-pretty font-body text-[15px] leading-relaxed text-white/75 sm:mt-4 sm:min-h-[3.25rem] sm:text-base lg:text-lg'>
					{f.note}
				</p>

				<div className='mt-5 flex flex-col items-center gap-2 md:items-start'>
					<span className='inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-xs font-semibold uppercase tracking-wide text-white/70'>
						<Check
							className='h-3.5 w-3.5 shrink-0 text-[#FFC900]'
							strokeWidth={3}
						/>
						{t.drinks.caffeine}
					</span>
					<span className='inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-xs font-semibold uppercase tracking-wide text-white/70'>
						<Check
							className='h-3.5 w-3.5 shrink-0 text-[#FFC900]'
							strokeWidth={3}
						/>
						{f.sugarfree ? t.drinks.sugarfree : t.drinks.tauVit}
					</span>
				</div>

				<a
					href='https://www.redbull.com'
					className='group mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFC900] px-6 py-3 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#0a1240] transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:px-7 sm:py-3.5'
				>
					{t.drinks.buy(f.name)}
					<ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1' />
				</a>
			</div>
		</div>
	)
}
