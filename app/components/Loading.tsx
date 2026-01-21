import Image from 'next/image';

const Loading = () => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-background z-50">
            <div className="relative flex flex-col items-center">
                <div className="w-24 h-24 md:w-32 md:h-32 relative flex items-center justify-center">
                    {/* Glow effect behind the logo */}
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />

                    <Image
                        src="/icon.svg"
                        alt="Uniben Marketplace Logo"
                        width={128}
                        height={128}
                        className="w-full h-full object-contain animate-logo-pulse"
                        priority
                    />
                </div>
            </div>
        </div>
    );
};

export default Loading;
