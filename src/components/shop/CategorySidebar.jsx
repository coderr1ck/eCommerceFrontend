import { useTranslation } from 'react-i18next';

function CategorySidebar({ 
  categories = [], 
  categoriesLoading = false, 
  selectedCategory, 
  onSelectCategory, 
  onClearFilters,
  className = '' 
}) {
  const { t } = useTranslation();

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">{t('categories')}</h3>
        {selectedCategory && (
          <button
            onClick={onClearFilters}
            className="text-xs text-primary hover:underline"
          >
            {t('clearAll')}
          </button>
        )}
      </div>
      
      <div className="space-y-1">
        <button
          onClick={() => onSelectCategory(null)}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
            !selectedCategory
              ? 'bg-primary/10 text-primary font-medium'
              : 'text-text hover:bg-muted/10'
          }`}
        >
          {t('allCategories')}
        </button>
        
        {categoriesLoading ? (
          <div className="space-y-2 px-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-8 bg-muted/20 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-text hover:bg-muted/10'
              }`}
            >
              {category.name}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default CategorySidebar;
