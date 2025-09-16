import { useReducer, useCallback } from 'react';

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialState = {
  categories: [
    {
      id: 'cspm',
      name: 'CSPM Executive Dashboard',
      widgets: [
        { id: 'namespace_alerts', name: 'Top 5 Namespace Specific Alerts', content: 'Critical security alerts from Kubernetes namespaces requiring immediate attention.' },
        { id: 'passed', name: 'Passed (7253)', content: '7,253 security checks passed successfully across all cloud resources.' },
        { id: 'failed', name: 'Failed (1328)', content: '1,328 security checks failed and require remediation.' },
        { id: 'not_available', name: 'Not Available (36)', content: '36 resources could not be scanned due to access restrictions.' },
      ]
    },
    {
      id: 'cwpp',
      name: 'CWPP Dashboard',
      widgets: [
        { id: 'registry_scan', name: 'Registry Scan Results', content: 'Container registry vulnerability scan summary and critical findings.' },
        { id: 'runtime_protection', name: 'Runtime Protection Status', content: 'Real-time container runtime security monitoring and threat detection.' },
      ]
    },
    {
      id: 'cloud_accounts', 
      name: 'Cloud Accounts',
      widgets: [
        { id: 'aws_compliance', name: 'AWS Compliance Score', content: 'Overall compliance score for AWS accounts with detailed breakdown by service.' },
        { id: 'azure_security', name: 'Azure Security Center', content: 'Azure Security Center recommendations and security score trends.' },
      ]
    }
  ],
  widgetLibrary: [
    { id: 'network_scan', name: 'Network Security Scan', content: 'Network vulnerability assessment and firewall rule analysis.' },
    { id: 'access_review', name: 'Access Rights Review', content: 'IAM permissions audit and access pattern analysis.' },
    { id: 'data_protection', name: 'Data Protection Status', content: 'Encryption status and data loss prevention monitoring.' },
  ],
  searchQuery: '',
  searchResults: [],
  activeDialog: null,
  selectedCategory: null,
  selectedWidget: null,
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
      
    case 'SET_ACTIVE_DIALOG':
      return { ...state, activeDialog: action.payload };
      
    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload };
      
    case 'SET_SELECTED_WIDGET':
      return { ...state, selectedWidget: action.payload };

    case 'ADD_WIDGET': {
      const newWidget = {
        ...action.payload.widget,
        id: generateId(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === action.payload.categoryId
            ? { ...category, widgets: [...category.widgets, newWidget] }
            : category
        ),
        activeDialog: null,
      };
    }

    case 'EDIT_WIDGET':
      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === action.payload.categoryId
            ? {
                ...category,
                widgets: category.widgets.map(widget =>
                  widget.id === action.payload.widgetId
                    ? { ...widget, ...action.payload.updates, updatedAt: new Date() }
                    : widget
                )
              }
            : category
        ),
        activeDialog: null,
      };

    case 'REMOVE_WIDGET':
      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === action.payload.categoryId
            ? {
                ...category,
                widgets: category.widgets.filter(widget => widget.id !== action.payload.widgetId)
              }
            : category
        ),
      };

    case 'ADD_CATEGORY': {
      const newCategory = {
        ...action.payload,
        id: generateId(),
        widgets: [],
      };
      
      return {
        ...state,
        categories: [...state.categories, newCategory],
        activeDialog: null,
      };
    }

    case 'REMOVE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(category => category.id !== action.payload),
      };

    case 'ADD_TO_LIBRARY': {
      const newWidget = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      return {
        ...state,
        widgetLibrary: [...state.widgetLibrary, newWidget],
      };
    }

    case 'ADD_FROM_LIBRARY': {
      const widget = state.widgetLibrary.find(w => w.id === action.payload.widgetId);
      if (!widget) return state;

      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === action.payload.categoryId
            ? { ...category, widgets: [...category.widgets, { ...widget, id: generateId() }] }
            : category
        ),
        widgetLibrary: state.widgetLibrary.filter(w => w.id !== action.payload.widgetId),
      };
    }

    case 'SEARCH_WIDGETS': {
      const query = action.payload.toLowerCase();
      const results = [];
      
      for (const category of state.categories) {
        for (const widget of category.widgets) {
          if (
            widget.name.toLowerCase().includes(query) ||
            widget.content.toLowerCase().includes(query) ||
            category.name.toLowerCase().includes(query)
          ) {
            results.push({
              widget,
              categoryId: category.id,
              categoryName: category.name,
            });
          }
        }
      }
      
      for (const widget of state.widgetLibrary) {
        if (widget.name.toLowerCase().includes(query) || widget.content.toLowerCase().includes(query)) {
          results.push({
            widget,
            categoryId: 'library',
            categoryName: 'Widget Library',
          });
        }
      }
      
      return { ...state, searchResults: results };
    }

    default:
      return state;
  }
}

export function useDashboard() {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    dispatch({ type: 'SEARCH_WIDGETS', payload: query });
  }, []);

  const setActiveDialog = useCallback((dialog) => {
    dispatch({ type: 'SET_ACTIVE_DIALOG', payload: dialog });
  }, []);

  const setSelectedCategory = useCallback((categoryId) => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: categoryId });
  }, []);

  const setSelectedWidget = useCallback((widget) => {
    dispatch({ type: 'SET_SELECTED_WIDGET', payload: widget });
  }, []);

  const addWidget = useCallback((categoryId, widget) => {
    dispatch({ type: 'ADD_WIDGET', payload: { categoryId, widget } });
  }, []);

  const editWidget = useCallback((categoryId, widgetId, updates) => {
    dispatch({ type: 'EDIT_WIDGET', payload: { categoryId, widgetId, updates } });
  }, []);

  const removeWidget = useCallback((categoryId, widgetId) => {
    dispatch({ type: 'REMOVE_WIDGET', payload: { categoryId, widgetId } });
  }, []);

  const addCategory = useCallback((category) => {
    dispatch({ type: 'ADD_CATEGORY', payload: category });
  }, []);

  const removeCategory = useCallback((categoryId) => {
    dispatch({ type: 'REMOVE_CATEGORY', payload: categoryId });
  }, []);

  const addToLibrary = useCallback((widget) => {
    dispatch({ type: 'ADD_TO_LIBRARY', payload: widget });
  }, []);

  const addFromLibrary = useCallback((categoryId, widgetId) => {
    dispatch({ type: 'ADD_FROM_LIBRARY', payload: { categoryId, widgetId } });
  }, []);

  return {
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
    addToLibrary,
    addFromLibrary,
  };
}