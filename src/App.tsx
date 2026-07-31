import React, { useState, useEffect, useMemo } from 'react';
import { DesignItem, CategoryType } from './types';
import { INITIAL_DESIGN_ITEMS } from './data/initialData';
import { Header } from './components/Header';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { DesignCard } from './components/DesignCard';
import { DesignDetailModal } from './components/DesignDetailModal';
import { AddDesignModal } from './components/AddDesignModal';
import { Toast } from './components/Toast';
import { Sparkles, Grid, Tag, SlidersHorizontal } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'design_inspiration_library_v1';

export default function App() {
  // Load items from localStorage or initial dataset
  const [items, setItems] = useState<DesignItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load items from localStorage', e);
    }
    return INITIAL_DESIGN_ITEMS;
  });

  // Save to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save items to localStorage', e);
    }
  }, [items]);

  // UI state
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<DesignItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ msg: string; type?: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ msg, type });
  };

  // Compute category item counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach((item) => {
      const cat = item.category.toUpperCase();
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [items]);

  // Filter items by category and search term
  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        // Category match
        if (selectedCategory !== 'ALL' && item.category.toUpperCase() !== selectedCategory.toUpperCase()) {
          return false;
        }

        // Search match
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const inTitle = item.title.toLowerCase().includes(q);
          const inSubtitle = item.subtitle?.toLowerCase().includes(q);
          const inCat = item.category.toLowerCase().includes(q);
          const inVocab = item.vocabulary.some((v) => v.toLowerCase().includes(q));
          const inNotes = item.aestheticDescription.toLowerCase().includes(q);
          return inTitle || inSubtitle || inCat || inVocab || inNotes;
        }

        return true;
      })
      .map((item, idx) => ({
        ...item,
        indexNumber: idx + 1,
      }));
  }, [items, selectedCategory, searchTerm]);

  // List of all unique categories available
  const availableCategories = useMemo<CategoryType[]>(() => {
    const defaultCats: CategoryType[] = [
      'ALL',
      'PRINT-TECH PAPER',
      'DITHER MONO',
      'VAST QUIET CINEMATIC',
      'DATA-AS-TEXTURE',
      'CLASSICAL REMIX',
      'GLITCHED ANTIQUITY',
      'ILLUSTRATED STORYBOOK',
      'REFERENCE STYLES',
    ];
    return defaultCats;
  }, []);

  // Update an item in state
  const handleUpdateItem = (updated: DesignItem) => {
    setItems((prev) => prev.map((it) => (it.id === updated.id ? updated : it)));
    if (selectedItem?.id === updated.id) {
      setSelectedItem(updated);
    }
  };

  // Delete an item
  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    if (selectedItem?.id === id) {
      setSelectedItem(null);
    }
    showToast('Item deleted from library', 'info');
  };

  // Add new item
  const handleAddItem = (newItem: DesignItem) => {
    const updatedList = [newItem, ...items];
    setItems(updatedList);
    showToast(`Added "${newItem.title}" to library`, 'success');
  };

  // Export JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(items, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `design_inspiration_library_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Library exported to JSON', 'success');
  };

  // Import JSON
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          setItems(imported);
          showToast(`Successfully imported ${imported.length} design entries!`, 'success');
        } else {
          showToast('Invalid JSON file format', 'error');
        }
      } catch (err) {
        showToast('Failed to parse JSON file', 'error');
      }
    };
    reader.readAsText(file);
  };

  // Reset to default preset
  const handleResetDefault = () => {
    if (confirm('Reset library to default preset entries? Any custom entries will be overwritten.')) {
      setItems(INITIAL_DESIGN_ITEMS);
      setSelectedCategory('ALL');
      setSearchTerm('');
      showToast('Library reset to 28 default preset entries', 'info');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans flex flex-col selection:bg-slate-900 selection:text-white">
      {/* Header */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onExport={handleExportJSON}
        onImport={handleImportJSON}
        onResetDefault={handleResetDefault}
        totalCount={items.length}
      />

      {/* Category Filter Bar */}
      <CategoryFilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
        totalCount={items.length}
      />

      {/* Main Dashboard Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Active Filter Bar Status */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="uppercase text-slate-900 font-bold">
              Showing {filteredItems.length} of {items.length} entries
            </span>
            {selectedCategory !== 'ALL' && (
              <span className="bg-slate-900 text-white px-2 py-0.5 rounded-full text-[10px] font-semibold">
                CATEGORY: {selectedCategory}
              </span>
            )}
            {searchTerm && (
              <span className="bg-slate-200 text-slate-900 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                SEARCH: "{searchTerm}"
              </span>
            )}
          </div>

          {(selectedCategory !== 'ALL' || searchTerm) && (
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchTerm('');
              }}
              className="text-slate-600 hover:text-slate-900 hover:underline uppercase text-[11px] font-semibold"
            >
              Clear Filters ✕
            </button>
          )}
        </div>

        {/* Grid Display */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <DesignCard
                key={item.id}
                item={item}
                totalCount={filteredItems.length}
                onSelect={(selected) => setSelectedItem(selected)}
                onTagClick={(tag) => setSearchTerm(tag)}
              />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-slate-200 bg-white rounded-2xl p-12 text-center my-12 space-y-4 shadow-sm">
            <SlidersHorizontal className="w-8 h-8 mx-auto text-slate-400" />
            <h3 className="text-xl font-bold text-slate-900">No matching design entries found</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try adjusting your search criteria or clear the active category filter to view the rest of the library.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchTerm('');
                }}
                className="bg-slate-900 text-white text-xs px-4 py-2 rounded-lg font-semibold"
              >
                Clear All Filters
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-slate-100 text-slate-800 text-xs px-4 py-2 rounded-lg font-semibold hover:bg-slate-200"
              >
                + Add New Entry
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-6 px-4 text-xs text-slate-400 font-medium mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>DESIGN INSPIRATION LIBRARY • HIGH-FIDELITY ARCHIVE</span>
          </div>
          <div className="text-center sm:text-right text-[11px] text-slate-400">
            PROMPT TEMPLATES & CREATIVE BRIEF GENERATOR • TAP ANY ENTRY TO EXPLORE
          </div>
        </div>
      </footer>

      {/* Design Detail Dialogue Box Modal */}
      <DesignDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
        onShowToast={(msg, type) => showToast(msg, type)}
      />

      {/* Add Design Inspiration Modal */}
      <AddDesignModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddItem={handleAddItem}
        categories={availableCategories}
        onShowToast={(msg, type) => showToast(msg, type)}
      />

      {/* Notification Toast */}
      <Toast
        message={toastMessage?.msg || null}
        type={toastMessage?.type}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
