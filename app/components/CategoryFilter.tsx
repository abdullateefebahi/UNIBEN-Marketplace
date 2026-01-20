interface CategoryFilterProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({ categories, activeCategory, onSelectCategory }: CategoryFilterProps) {
    return (
        <div className="sticky top-[64px] z-40 bg-gray-50 dark:bg-black">
            {/* Top red section extending from header */}
            <div className="absolute top-0 left-0 right-0 h-[50%] bg-gradient-to-r from-[#be123c] to-[#881337]" />

            {/* Button Container */}
            <div className="relative z-10 flex overflow-x-auto px-4 pb-4 pt-2 gap-2 no-scrollbar">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onSelectCategory(category)}
                        className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-sm
              ${activeCategory === category
                                ? 'bg-[#be123c] text-white border-2 border-white dark:border-white'
                                : 'bg-white text-[#be123c] border border-transparent dark:bg-neutral-900'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
}
