import { Plus, Library } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function WidgetLibrary({ widgets, categories, onAddToCategory }) {
  if (widgets.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center space-x-3">
        <Library className="h-5 w-5 text-primary" />
        <div>
          <h2 className="text-xl font-semibold text-foreground">Widget Library</h2>
          <p className="text-sm text-muted-foreground">
            {widgets.length} available widget{widgets.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {widgets.map((widget) => (
          <Card key={widget.id} className="widget-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-card-foreground truncate pr-2">{widget.name}</h3>
                <Badge variant="outline" className="text-xs">Available</Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">{widget.content}</p>
              
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-medium">Add to category:</p>
                <div className="flex flex-wrap gap-1">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant="outline"
                      size="sm"
                      onClick={() => onAddToCategory(category.id, widget.id)}
                      className="h-7 px-2 text-xs"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      {category.name}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}