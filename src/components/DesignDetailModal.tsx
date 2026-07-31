import React, { useState, useEffect } from 'react';
import { DesignItem } from '../types';
import { Copy, Check, X, Sparkles, Edit3, Save, Plus, Trash2, Tag, BookOpen, Terminal } from 'lucide-react';

interface DesignDetailModalProps {
  item: DesignItem | null;
  onClose: () => void;
  onUpdateItem: (updatedItem: DesignItem) => void;
  onDeleteItem: (id: string) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const DesignDetailModal: React.FC<DesignDetailModalProps> = ({
  item,
  onClose,
  onUpdateItem,
  onDeleteItem,
  onShowToast,
}) => {
  if (!item) return null;

  // Local state for editing fields
  const [aestheticDescription, setAestheticDescription] = useState(item.aestheticDescription);
  const [imagePrompt, setImagePrompt] = useState(item.imagePrompt);
  const [brief, setBrief] = useState(item.brief);
  const [vocabulary, setVocabulary] = useState<string[]>(item.vocabulary);
  const [newTagInput, setNewTagInput] = useState('');

  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);

  const [isEditingRecipe, setIsEditingRecipe] = useState(false);
  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);

  // Sync state when item changes
  useEffect(() => {
    setAestheticDescription(item.aestheticDescription);
    setImagePrompt(item.imagePrompt);
    setBrief(item.brief);
    setVocabulary(item.vocabulary);
    setIsEditingRecipe(false);
  }, [item]);

  // Handle Clipboard Copies
  const handleCopyBrief = () => {
    navigator.clipboard.writeText(brief);
    setCopiedBrief(true);
    onShowToast('Creative Brief copied to clipboard!', 'success');
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(imagePrompt);
    setCopiedPrompt(true);
    onShowToast('Image Prompt copied to clipboard!', 'success');
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyTag = (tag: string) => {
    navigator.clipboard.writeText(tag);
    setCopiedTag(tag);
    onShowToast(`Term "${tag}" copied!`, 'info');
    setTimeout(() => setCopiedTag(null), 1500);
  };

  // Vocabulary Tag Management
  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagInput.trim()) return;
    const updated = [...vocabulary, newTagInput.trim()];
    setVocabulary(updated);
    setNewTagInput('');
    onUpdateItem({ ...item, vocabulary: updated });
    onShowToast('Added vocabulary term', 'success');
  };

  const handleRemoveTag = (indexToRemove: number) => {
    const updated = vocabulary.filter((_, idx) => idx !== indexToRemove);
    setVocabulary(updated);
    onUpdateItem({ ...item, vocabulary: updated });
  };

  // Notes Auto-save
  const handleNotesChange = (value: string) => {
    setAestheticDescription(value);
    onUpdateItem({ ...item, aestheticDescription: value });
  };

  // Recipe Save
  const handleSaveRecipe = () => {
    onUpdateItem({ ...item, imagePrompt, brief });
    setIsEditingRecipe(false);
    onShowToast('Prompt & Brief templates saved', 'success');
  };

  // AI Re-analysis via Gemini API endpoint
  const handleAIReAnalyze = async () => {
    try {
      setIsAnalyzingAI(true);
      onShowToast('Analyzing screenshot with Gemini AI...', 'info');

      // Convert image to base64 if needed, or fetch
      let base64Data = '';
      if (item.imageUrl.startsWith('data:image')) {
        base64Data = item.imageUrl;
      } else {
        // Fetch image as blob
        const res = await fetch(item.imageUrl);
        const blob = await res.blob();
        base64Data = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      }

      const response = await fetch('/api/analyze-design', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          title: item.title,
        }),
      });

      const json = await response.json();
      if (!json.success || !json.data) {
        throw new Error(json.error || 'Failed to re-analyze image');
      }

      const { aestheticDescription: aiDesc, vocabulary: aiVocab, imagePrompt: aiPrompt, brief: aiBrief, vibe: aiVibe } = json.data;

      setAestheticDescription(aiDesc);
      setVocabulary(aiVocab);
      setImagePrompt(aiPrompt);
      setBrief(aiBrief);

      const updated: DesignItem = {
        ...item,
        subtitle: aiVibe || item.subtitle,
        aestheticDescription: aiDesc,
        vocabulary: aiVocab,
        imagePrompt: aiPrompt,
        brief: aiBrief,
      };

      onUpdateItem(updated);
      onShowToast('✨ AI Aesthetic Analysis complete!', 'success');
    } catch (err: any) {
      console.error(err);
      onShowToast(err.message || 'AI Analysis failed', 'error');
    } finally {
      setIsAnalyzingAI(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl max-h-[92vh] flex flex-col my-auto overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Navigation Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-900"></span>
            <span className="uppercase font-bold tracking-wider text-slate-900">
              {item.category}
            </span>
            <span>•</span>
            <span className="font-mono">INDEX #{item.indexNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAIReAnalyze}
              disabled={isAnalyzingAI}
              className="bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 transition-colors disabled:opacity-50"
              title="Generate fresh AI aesthetic breakdown using Gemini"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{isAnalyzingAI ? 'Analyzing...' : 'AI Analyze'}</span>
            </button>

            <button
              onClick={() => {
                if (confirm(`Delete "${item.title}" from library?`)) {
                  onDeleteItem(item.id);
                  onClose();
                }
              }}
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition-colors"
              title="Delete entry"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
              title="Close modal (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Screenshot Image Container */}
          <div className="relative w-full border border-slate-100 bg-slate-900 rounded-xl overflow-hidden group">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full max-h-[380px] object-contain mx-auto bg-slate-900"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tight shadow-sm">
              Full Screenshot Preview
            </div>
          </div>

          {/* Title & Vibe Header */}
          <div className="border-b border-slate-100 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">
                {item.title}
              </h2>
              {item.subtitle && (
                <span className="text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 self-start sm:self-auto">
                  {item.subtitle}
                </span>
              )}
            </div>
          </div>

          {/* Analysis Field 1: Aesthetic Description Text Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                <span>Aesthetic Description</span>
              </label>
              <span className="text-[11px] text-slate-400">Auto-saved notes</span>
            </div>
            <textarea
              value={aestheticDescription}
              onChange={(e) => handleNotesChange(e.target.value)}
              rows={3}
              placeholder="Store your detailed design analysis notes here..."
              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl text-slate-800 text-sm p-4 leading-relaxed focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:bg-white placeholder-slate-400 transition-all"
            />
          </div>

          {/* Analysis Field 2: Design Vocabulary Tag Pills */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-slate-500" />
                <span>Design Vocabulary</span>
              </label>
              <span className="text-[11px] text-slate-400">Click term to copy</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {vocabulary.map((tag, idx) => {
                const isSelected = tag === vocabulary[0];
                return (
                  <div
                    key={idx}
                    onClick={() => handleCopyTag(tag)}
                    className={`group relative cursor-pointer text-xs px-2.5 py-1 rounded-md font-medium transition-all flex items-center gap-1.5 ${
                      copiedTag === tag
                        ? 'bg-emerald-600 text-white'
                        : isSelected
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveTag(idx);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-[10px] hover:text-rose-500 ml-1 transition-opacity"
                      title="Remove tag"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}

              {/* Add New Vocabulary Form Inline */}
              <form onSubmit={handleAddTag} className="flex items-center gap-1">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  placeholder="+ New vocabulary term..."
                  className="bg-slate-50 border border-dashed border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-md focus:outline-none focus:border-slate-400 w-44"
                />
                {newTagInput && (
                  <button
                    type="submit"
                    className="bg-slate-900 text-white text-xs px-2 py-1 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Actionable Assets Section: Creative Brief & Image Recipe Box */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-slate-500" />
                <span>Image Recipe & Prompt Templates</span>
              </label>
              <button
                type="button"
                onClick={() => setIsEditingRecipe(!isEditingRecipe)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isEditingRecipe ? 'Done Editing' : 'Edit Templates'}</span>
              </button>
            </div>

            {isEditingRecipe ? (
              <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
                <div>
                  <label className="block mb-1 font-bold text-slate-700">Image Prompt Template:</label>
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    rows={3}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-bold text-slate-700">Creative Brief Template:</label>
                  <textarea
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    rows={4}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none text-xs"
                  />
                </div>
                <button
                  onClick={handleSaveRecipe}
                  className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Templates</span>
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-100 rounded-xl text-xs p-4 leading-relaxed space-y-2 text-slate-700">
                <div className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  Image Recipe — fill [SUBJECT], send to FLUX / Midjourney / Gemini @ 2K
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200 text-slate-800 select-all whitespace-pre-wrap font-mono text-xs">
                  {brief}
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Modal Bottom Action Bar */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleCopyPrompt}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-900 text-white py-2.5 px-5 rounded-lg text-xs font-bold hover:bg-slate-800 active:scale-[0.98] transition-all ${
                copiedPrompt ? 'bg-emerald-600 hover:bg-emerald-700' : ''
              }`}
            >
              {copiedPrompt ? <Check className="w-4 h-4 text-emerald-200" /> : <Copy className="w-4 h-4" />}
              <span>{copiedPrompt ? 'PROMPT COPIED!' : 'Copy Image Prompt'}</span>
            </button>

            <button
              onClick={handleCopyBrief}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 py-2.5 px-5 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-100 active:scale-[0.98] transition-all ${
                copiedBrief ? 'border-emerald-500 text-emerald-700 bg-emerald-50' : ''
              }`}
            >
              {copiedBrief ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedBrief ? 'BRIEF COPIED!' : 'Copy Creative Brief'}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs px-5 py-2.5 rounded-lg border border-slate-200 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
