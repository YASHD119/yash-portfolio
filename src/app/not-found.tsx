import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pt-24">
      <h1 className="text-4xl font-medium tracking-tight text-text">This page doesn't exist</h1>
      <p className="mt-5">
        <Link href="/" className="text-accent hover:underline">Go to the home page</Link>
      </p>
    </div>
  )
}
