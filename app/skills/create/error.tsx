
"use client";

export default function ErrorPage({
    error,
    reset,

}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <div className="mt-4 flex flex-col gap-4 mx-auto max-w-md">
            <h1 className="text-red-500">{error.message}</h1>
            <p>There was an error creating the skill. Please try again.</p>
            <button onClick={reset} className="btn btn-primary self-center">
                Try Again
            </button>
        </div>
    );
}