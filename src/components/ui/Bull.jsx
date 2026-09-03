import { cn } from '@/utils/cn'

export function Bull({ side }) {
  const isLeft = side === 'left'
  return (
    <div
      className={cn(
        'pointer-events-none absolute left-1/2 top-1/2 w-[56%] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
        isLeft ? 'clash-bull-l' : 'clash-bull-r',
      )}
    >
      <div style={{ animation: `clash-bull-${isLeft ? 'l' : 'r'} 2.1s both` }}>
        <img
          src='/bull.png'
          alt=''
          className='w-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.5)]'
          style={{ transform: isLeft ? 'none' : 'scaleX(-1)' }}
        />
      </div>
    </div>
  )
}
