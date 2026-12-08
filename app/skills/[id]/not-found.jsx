import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="mt-4 flex flex-col gap-4 mx-auto max-w-md border border-gray-300 rounded-lg p-4 text-center">
            <h2>Not Found</h2>
            <p>Could not find requested resource</p>
            <Link href="/skills" className="btn btn-primary">
                Return Home
            </Link>
        </div>
    )
}