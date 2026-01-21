import Image from 'next/image';

const Loading = () => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm z-50">
            <div className="relative flex flex-col items-center">
                {/* Circle Container */}
                <div className="w-16 h-16 rounded-full bg-white dark:bg-neutral-900 shadow-xl border border-gray-100 dark:border-neutral-800 flex items-center justify-center relative">
                    {/* Glow effect behind the logo (optional, keeping it subtle or removing if 'cleaner' is desired) */}
                    <div className="absolute inset-0 bg-[#9f1239]/10 blur-xl rounded-full animate-pulse" />

                    <Image
                        src="/icon.svg"
                        alt="Loading..."
                        width={32}
                        height={32}
                        className="w-8 h-8 object-contain animate-logo-pulse"
                        priority
                    />
                </div>
            </div>
        </div>
    );
};

export default Loading;
