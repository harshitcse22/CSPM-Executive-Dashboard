import { useDashboard } from '@/hooks/useDashboard';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { CategorySection } from '@/components/dashboard/CategorySection';
import { SearchResults } from '@/components/dashboard/SearchResults';
import { WidgetLibrary } from '@/components/dashboard/WidgetLibrary';
import { AddWidgetDialog } from '@/components/dashboard/AddWidgetDialog';
import { EditWidgetDialog } from '@/components/dashboard/EditWidgetDialog';
import { AddCategoryDialog } from '@/components/dashboard/AddCategoryDialog';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const {
    state,
    setSearchQuery,
    setActiveDialog,
    setSelectedCategory,
    setSelectedWidget,
    addWidget,
    editWidget,
    removeWidget,
    addCategory,
    removeCategory,
    addFromLibrary,
  } = useDashboard();
  
  const { toast } = useToast();

  const handleAddWidget = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveDialog('add-widget');
  };

  const handleEditWidget = (widget) => {
    setSelectedWidget(widget);
    const category = state.categories.find(cat => 
      cat.widgets.some(w => w.id === widget.id)
    );
    if (category) {
      setSelectedCategory(category.id);
      setActiveDialog('edit-widget');
    }
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    const category = state.categories.find(cat => cat.id === categoryId);
    const widget = category?.widgets.find(w => w.id === widgetId);
    removeWidget(categoryId, widgetId);
    toast({
      title: "🗑️ Widget Removed",
      description: `"${widget?.name || 'Widget'}" has been removed from ${category?.name}`,
      className: "border-red-200 bg-red-50 text-red-800",
      duration: 4000,
    });
  };

  const handleAddWidgetSubmit = (widget) => {
    if (state.selectedCategory) {
      const categoryName = state.categories.find(cat => cat.id === state.selectedCategory)?.name;
      addWidget(state.selectedCategory, widget);
      toast({
        title: "✅ Widget Successfully Added!",
        description: `"${widget.name}" has been added to ${categoryName}`,
        className: "border-green-200 bg-green-50 text-green-800",
        duration: 4000,
      });
    }
  };

  const handleEditWidgetSubmit = (updates) => {
    if (state.selectedCategory && state.selectedWidget) {
      editWidget(state.selectedCategory, state.selectedWidget.id, updates);
      toast({
        title: "✏️ Widget Updated Successfully!",
        description: `"${updates.name}" has been updated with new changes`,
        className: "border-blue-200 bg-blue-50 text-blue-800",
        duration: 4000,
      });
    }
  };

  const handleAddCategory = () => {
    setActiveDialog('add-category');
  };

  const handleAddCategorySubmit = (category) => {
    addCategory(category);
    toast({
      title: "📁 New Category Created!",
      description: `"${category.name}" category is ready for widgets`,
      className: "border-purple-200 bg-purple-50 text-purple-800",
      duration: 4000,
    });
  };

  const handleRemoveCategory = (categoryId) => {
    const category = state.categories.find(cat => cat.id === categoryId);
    const widgetCount = category?.widgets.length || 0;
    removeCategory(categoryId);
    toast({
      title: "🗂️ Category Deleted",
      description: `"${category?.name}" and ${widgetCount} widget${widgetCount !== 1 ? 's' : ''} removed`,
      className: "border-orange-200 bg-orange-50 text-orange-800",
      duration: 5000,
    });
  };

  const handleAddFromLibrary = (categoryId, widgetId) => {
    const widget = state.widgetLibrary.find(w => w.id === widgetId);
    const category = state.categories.find(cat => cat.id === categoryId);
    addFromLibrary(categoryId, widgetId);
    toast({
      title: "📚 Widget Added from Library!",
      description: `"${widget?.name}" moved to ${category?.name}`,
      className: "border-indigo-200 bg-indigo-50 text-indigo-800",
      duration: 4000,
    });
  };

  const selectedCategoryName = state.selectedCategory
    ? state.categories.find(cat => cat.id === state.selectedCategory)?.name || ''
    : '';

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        searchQuery={state.searchQuery}
        onSearchChange={setSearchQuery}
        onAddCategory={handleAddCategory}
        onManageWidgets={() => setActiveDialog('manage-widgets')}
      />

      <main className="container mx-auto px-6 py-8 space-y-8">
        {state.searchQuery ? (
          <SearchResults
            query={state.searchQuery}
            results={state.searchResults}
            onEditWidget={handleEditWidget}
            onRemoveWidget={handleRemoveWidget}
          />
        ) : (
          <>
            {state.categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                onAddWidget={handleAddWidget}
                onEditWidget={handleEditWidget}
                onRemoveWidget={handleRemoveWidget}
                onRemoveCategory={handleRemoveCategory}
              />
            ))}

            <WidgetLibrary
              widgets={state.widgetLibrary}
              categories={state.categories}
              onAddToCategory={handleAddFromLibrary}
            />
          </>
        )}
      </main>

      <AddWidgetDialog
        isOpen={state.activeDialog === 'add-widget'}
        categoryName={selectedCategoryName}
        onClose={() => setActiveDialog(null)}
        onAdd={handleAddWidgetSubmit}
      />

      <EditWidgetDialog
        isOpen={state.activeDialog === 'edit-widget'}
        widget={state.selectedWidget}
        onClose={() => setActiveDialog(null)}
        onSave={handleEditWidgetSubmit}
      />

      <AddCategoryDialog
        isOpen={state.activeDialog === 'add-category'}
        onClose={() => setActiveDialog(null)}
        onAdd={handleAddCategorySubmit}
      />
    </div>
  );
};

export default Index;