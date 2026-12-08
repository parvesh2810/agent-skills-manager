export default function Loading() {
    return (
        <div className="my-4 p-6 gap-4 mx-auto max-w-md">
            {[1, 2, 3].map((_, index) => (
                <div className="grid grid-cols-1 gap-4" key={index}>
                    <div className="card bg-base-200 mt-2">
                        <div className="card-body">
                            <div className="skeleton h-6 w-3/4"></div>
                            <div className="skeleton h-4 w-full mt-2"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}