import { WidgetCard } from './WidgetCard';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';

export function SearchResults({ query, results, onEditWidget, onRemoveWidget }) {
  if (!query) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center space-x-3">
        <Search className="h-5 w-5 text-primary" />
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Search Results for "{query}"
          </h2>
          <p className="text-sm text-muted-foreground">
            Found {results.length} widget{results.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="widget-card bg-muted/20 flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-muted-foreground">No widgets found</p>
              <p className="text-sm text-muted-foreground/80">
                Try searching with different keywords
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(
            results.reduce((acc, result) => {
              if (!acc[result.categoryName]) {
                acc[result.categoryName] = [];
              }
              acc[result.categoryName].push(result);
              return acc;
            }, {})
          ).map(([categoryName, categoryResults]) => (
            <div key={categoryName} className="space-y-3">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary">{categoryName}</Badge>
                <span className="text-sm text-muted-foreground">
                  {categoryResults.length} result{categoryResults.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {categoryResults.map((result) => (
                  <WidgetCard
                    key={result.widget.id}
                    widget={result.widget}
                    categoryId={result.categoryId}
                    onEdit={onEditWidget}
                    onRemove={onRemoveWidget}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}