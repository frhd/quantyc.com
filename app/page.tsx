import Link from 'next/link'
import { Mark } from './components/mark'

const link = 'text-red-600 dark:text-red-400 hover:underline'

export default function Page() {
  return (
    <section className="max-w-[400px] transition-all duration-300 ease-in-out">
      <Mark />
      <p className="mb-4">
        <strong>Added:</strong> things that work.
      </p>
      <p className="mb-4">
        <strong>Changed:</strong> things that worked, but could be explained better.
      </p>
      <p className="mb-4">
        <strong>Removed:</strong> things that only looked like they worked.
      </p>
      <p className="mb-4">
        <strong>Fixed:</strong> more than would be comfortable to list.
      </p>
      <p className="mb-4">
        This has been going on for some years and is expected to continue. The current state is under{' '}
        <strong><Link href="/projects" className={link}>projects</Link></strong>.
      </p>
    </section>
  )
}
