import { ButtonHTMLAttributes } from 'react'
import { clsx } from 'clsx'
export default function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={clsx("px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50", className)} {...props} />
}
