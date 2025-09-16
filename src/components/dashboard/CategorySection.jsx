import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WidgetCard } from './WidgetCard';

export function CategorySection({
  category,
  onAddWidget,
  onEditWidget,
  onRemoveWidget,
  onRemoveCategory,
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">{category.name}</h2>
          <p className="text-sm text-muted-foreground">
            {category.widgets.length} widget{category.widgets.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAddWidget(category.id)}
            className="space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Widget</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemoveCategory(category.id)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {category.widgets.length === 0 ? (
        <div className="widget-card border-dashed bg-muted/20 flex flex-col items-center justify-center py-12">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-medium text-muted-foreground">No widgets in this category</p>
              <p className="text-sm text-muted-foreground/80">Add your first widget to get started</p>
            </div>
            <Button
              variant="outline"
              onClick={() => onAddWidget(category.id)}
              className="mt-4"
            >
              Add Widget
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {category.widgets.map((widget) => (
            <WidgetCard
              key={widget.id}
              widget={widget}
              categoryId={category.id}
              onEdit={onEditWidget}
              onRemove={onRemoveWidget}
            />
          ))}
        </div>
      )}
    </section>
  );
}