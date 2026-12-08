export default function Loading() {
    return (
        <div className="my-4 p-6 gap-4 mx-auto max-w-md">
            <div className="card bg-base-200">
                <div className="card-body">
                    <div className="skeleton h-6 w-3/4"></div>
                    <div className="skeleton h-4 w-full mt-2"></div>
                </div>
            </div>
        </div>
    );
}