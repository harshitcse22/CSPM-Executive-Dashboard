import { Search, Plus, Settings, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function DashboardHeader({
  searchQuery,
  onSearchChange,
  onAddCategory,
  onManageWidgets,
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">CSPM Executive Dashboard</h1>
                <p className="text-sm text-muted-foreground">Cloud Security Posture Management</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search widgets and categories..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-80 pl-10"
              />
            </div>

            <Button variant="outline" onClick={onManageWidgets} className="space-x-2">
              <Settings className="h-4 w-4" />
              <span>Manage</span>
            </Button>

            <Button onClick={onAddCategory} className="space-x-2 dashboard-gradient">
              <Plus className="h-4 w-4" />
              <span>Add Category</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}