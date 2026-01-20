import { MapPin, CheckCircle } from 'lucide-react';

interface ProductCardProps {
    title: string;
    price: string;
    location: string;
    category: string;
    imageUrl?: string;
}

export default function ProductCard({ title, price, location, category, imageUrl }: ProductCardProps) {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col dark:bg-neutral-900 dark:border-neutral-800">
            {/* Image Handling */}
            <div className="relative h-40 bg-gray-100 flex items-center justify-center dark:bg-neutral-800">
                {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <span className="text-gray-400 text-sm">Product Photo</span>
                )}

                {/* Verified Badge */}
                <div className="absolute top-2 right-2">
                    <CheckCircle className="w-5 h-5 text-yellow-500 bg-white rounded-full fill-white" />
                </div>
            </div>

            <div className="p-3 flex flex-col flex-1">
                <span className="self-start px-2 py-0.5 text-[10px] font-semibold text-white bg-[#9f1239] rounded-full mb-1">
                    {category}
                </span>
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1 dark:text-white">{title}</h3>
                <p className="text-sm font-bold text-[#9f1239] mt-0.5">{price}</p>

                <div className="flex items-center mt-2 text-xs text-gray-400 gap-1">
                    <MapPin className="w-3 h-3" />
                    <span className="line-clamp-1">{location}</span>
                </div>
            </div>
        </div>
    );
}
