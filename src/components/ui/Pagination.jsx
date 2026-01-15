import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function Pagination({ 
  pageNumber = 0, 
  totalPages = 1, 
  totalElements = 0,
  first = true, 
  last = true, 
  onPageChange 
}) {
  const { t } = useTranslation();

  const handlePrevious = () => {
    if (!first && onPageChange) {
      onPageChange(pageNumber - 1);
    }
  };

  const handleNext = () => {
    if (!last && onPageChange) {
      onPageChange(pageNumber + 1);
    }
  };

  const handlePageClick = (page) => {
    if (page !== pageNumber && onPageChange) {
      onPageChange(page);
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(0);
      
      if (pageNumber > 2) {
        pages.push('...');
      }
      
      // Show pages around current
      const start = Math.max(1, pageNumber - 1);
      const end = Math.min(totalPages - 2, pageNumber + 1);
      
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }
      
      if (pageNumber < totalPages - 3) {
        pages.push('...');
      }
      
      // Always show last page
      if (!pages.includes(totalPages - 1)) {
        pages.push(totalPages - 1);
      }
    }
    
    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-surface border-t border-muted/20">
      {/* Mobile view */}
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={handlePrevious}
          disabled={first}
          className="relative inline-flex items-center px-4 py-2 text-sm font-medium text-text bg-background border border-muted/30 rounded-md hover:bg-muted/10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('previous')}
        </button>
        <button
          onClick={handleNext}
          disabled={last}
          className="relative ml-3 inline-flex items-center px-4 py-2 text-sm font-medium text-text bg-background border border-muted/30 rounded-md hover:bg-muted/10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('next')}
        </button>
      </div>

      {/* Desktop view */}
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">
            {t('showingPage')} <span className="font-medium">{pageNumber + 1}</span> {t('of')}{' '}
            <span className="font-medium">{totalPages}</span> ({totalElements} {t('items')})
          </p>
        </div>
        <div>
          <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
            {/* Previous button */}
            <button
              onClick={handlePrevious}
              disabled={first}
              className="relative inline-flex items-center rounded-l-md px-2 py-2 text-muted bg-background border border-muted/30 hover:bg-muted/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="sr-only">{t('previous')}</span>
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Page numbers */}
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span
                  key={`ellipsis-${index}`}
                  className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-muted bg-background border border-muted/30"
                >
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => handlePageClick(page)}
                  className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold border border-muted/30 ${
                    page === pageNumber
                      ? 'z-10 bg-primary text-white'
                      : 'text-text bg-background hover:bg-muted/10'
                  }`}
                >
                  {page + 1}
                </button>
              )
            ))}

            {/* Next button */}
            <button
              onClick={handleNext}
              disabled={last}
              className="relative inline-flex items-center rounded-r-md px-2 py-2 text-muted bg-background border border-muted/30 hover:bg-muted/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="sr-only">{t('next')}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Pagination;
