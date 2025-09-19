import { User } from '../../domain/types'
export default function Avatar({ user }: { user: User }) {
  const initials = user.name.split(' ').map(p => p[0]).slice(0,2).join('').toUpperCase()
  return <div className="w-7 h-7 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-xs" title={user.name} aria-label={user.name}>{initials}</div>
}
