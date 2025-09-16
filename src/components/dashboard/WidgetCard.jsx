import { X, Edit, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function WidgetCard({ widget, categoryId, onEdit, onRemove }) {
  return (
    <Card className="widget-card group">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <h3 className="font-semibold text-card-foreground truncate pr-2">{widget.name}</h3>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(widget)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Widget
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onRemove(categoryId, widget.id)}
                className="text-destructive focus:text-destructive"
              >
                <X className="mr-2 h-4 w-4" />
                Remove Widget
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{widget.content}</p>
        {widget.updatedAt && (
          <p className="text-xs text-muted-foreground mt-3 opacity-60">
            Updated {new Date(widget.updatedAt).toLocaleDateString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
}