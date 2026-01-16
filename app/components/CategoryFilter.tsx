interface CategoryFilterProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({ categories, activeCategory, onSelectCategory }: CategoryFilterProps) {
    return (
        <div className="sticky top-[64px] z-40 bg-white py-2 shadow-sm">
            <div className="flex overflow-x-auto px-4 gap-2 no-scrollbar pb-1">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onSelectCategory(category)}
                        className={`px-5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border
              ${activeCategory === category
                                ? 'bg-[#691b31] text-white border-[#691b31]'
                                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
}
