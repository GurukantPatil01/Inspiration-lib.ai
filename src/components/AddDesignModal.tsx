import React, { useState } from 'react';
import { DesignItem, CategoryType } from '../types';
import { X, Sparkles, Upload, Link as LinkIcon, Plus } from 'lucide-react';

interface AddDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (newItem: DesignItem) => void;
  categories: CategoryType[];
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const AddDesignModal: React.FC<AddDesignModalProps> = ({
  isOpen,
  onClose,
  onAddItem,
  categories,
  onShowToast,
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<string>('PRINT-TECH PAPER');
  const [customCategory, setCustomCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  
  const [vocabularyInput, setVocabularyInput] = useState('');
  const [aestheticDescription, setAestheticDescription] = useState('');
  const [imagePrompt, setImagePrompt] = useState('');
  const [brief, setBrief] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Handle local image file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setImageUrl(dataUrl);
      setImagePreview(dataUrl);
      onShowToast('Image loaded for inspiration entry', 'info');
    };
    reader.readAsDataURL(file);
  };

  // AI Auto Analysis on uploaded screenshot
  const handleAIAutoAnalyze = async () => {
    if (!imageUrl && !imagePreview) {
      onShowToast('Please upload or link an image first', 'error');
      return;
    }

    try {
      setIsAnalyzing(true);
      onShowToast('✨ AI Analyzing screenshot with Gemini...', 'info');

      const response = await fetch('/api/analyze-design', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview || imageUrl,
          title: title || 'New Inspiration Entry',
        }),
      });

      const json = await response.json();
      if (!json.success || !json.data) {
        throw new Error(json.error || 'Failed to analyze design image');
      }

      const { category: aiCat, vibe: aiVibe, aestheticDescription: aiDesc, vocabulary: aiVocab, imagePrompt: aiPrompt, brief: aiBrief } = json.data;

      if (!title) setTitle(`Inspiration #${Math.floor(Math.random() * 900 + 100)}`);
      setSubtitle(aiVibe || 'editorial x print DNA');
      if (aiCat) setCategory(aiCat.toUpperCase());
      setAestheticDescription(aiDesc || '');
      setVocabularyInput(Array.isArray(aiVocab) ? aiVocab.join(', ') : '');
      setImagePrompt(aiPrompt || '');
      setBrief(aiBrief || '');

      onShowToast('✨ AI Aesthetic Analysis complete!', 'success');
    } catch (err: any) {
      console.error(err);
      onShowToast(err.message || 'AI Analysis failed', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      onShowToast('Title is required', 'error');
      return;
    }

    const finalImage = imagePreview || imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80';
    const finalCategory = category === 'CUSTOM' ? customCategory.toUpperCase() || 'GENERAL' : category;

    const vocabList = vocabularyInput
      ? vocabularyInput.split(',').map((s) => s.trim()).filter(Boolean)
      : ['editorial print', 'warm paper ground', 'clean layout'];

    const newItem: DesignItem = {
      id: `des-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'editorial x design DNA',
      imageUrl: finalImage,
      category: finalCategory,
      indexNumber: 0, // will be auto calculated by parent
      vocabulary: vocabList,
      aestheticDescription: aestheticDescription.trim() || 'Custom design screenshot entry.',
      imagePrompt: imagePrompt.trim() || `[SUBJECT: ${title}] minimal editorial design, warm paper texture, clean typography.`,
      brief: brief.trim() || `IMAGE RECIPE — fill [SUBJECT]\n\n[SUBJECT: ${title}] editorial print design recipe.`,
      createdAt: new Date().toISOString().split('T')[0],
    };

    onAddItem(newItem);
    onClose();

    // Reset form
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setImagePreview('');
    setVocabularyInput('');
    setAestheticDescription('');
    setImagePrompt('');
    setBrief('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl max-h-[90vh] flex flex-col my-auto overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
          <h3 className="font-bold text-xl text-slate-900">
            Add New Design Inspiration
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          
          {/* Image Source */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <label className="block font-bold uppercase text-[10px] text-slate-400 tracking-wider">Screenshot Source *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* File upload */}
              <label className="border border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                <Upload className="w-5 h-5 text-slate-500" />
                <span className="font-semibold text-slate-700">Upload Local Screenshot</span>
                <span className="text-[10px] text-slate-400">PNG, JPG, WEBP, GIF</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>

              {/* URL Input */}
              <div className="space-y-1">
                <label className="text-[11px] text-slate-500 font-medium">Or paste image URL:</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setImagePreview(e.target.value);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
                />
                {imagePreview && (
                  <div className="mt-2 h-20 border border-slate-200 rounded-lg overflow-hidden bg-slate-900">
                    <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            {imagePreview && (
              <button
                type="button"
                onClick={handleAIAutoAnalyze}
                disabled={isAnalyzing}
                className="w-full mt-2 bg-slate-900 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors font-semibold"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>{isAnalyzing ? 'Analyzing Image...' : 'Auto-Fill Fields with Gemini AI'}</span>
              </button>
            )}
          </div>

          {/* Title & Subtitle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Design Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Stillpage, Voxel Meditation"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs font-medium"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Vibe / Subtitle</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. warm editorial x print DNA"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
              />
            </div>
          </div>

          {/* Category selection */}
          <div>
            <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs font-medium"
            >
              {categories.filter(c => c !== 'ALL').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="CUSTOM">+ Custom Category</option>
            </select>
            {category === 'CUSTOM' && (
              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Enter custom category name..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 mt-2 focus:outline-none text-xs"
              />
            )}
          </div>

          {/* Aesthetic Description */}
          <div>
            <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Aesthetic Description Notes</label>
            <textarea
              value={aestheticDescription}
              onChange={(e) => setAestheticDescription(e.target.value)}
              rows={2}
              placeholder="Analysis notes on composition, colors, layout, and atmosphere..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
            />
          </div>

          {/* Vocabulary Tags */}
          <div>
            <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Design Vocabulary Terms (Comma Separated)</label>
            <input
              type="text"
              value={vocabularyInput}
              onChange={(e) => setVocabularyInput(e.target.value)}
              placeholder="e.g. voxel-rendered landscape, halftone CMYK dot texture, pale sage ground"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
            />
          </div>

          {/* Image Prompt & Brief */}
          <div className="space-y-2">
            <div>
              <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Image Prompt Template</label>
              <textarea
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                rows={2}
                placeholder="[SUBJECT: ...] minimal design..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
              />
            </div>
            <div>
              <label className="block mb-1 font-bold uppercase text-[10px] text-slate-400 tracking-wider">Creative Brief Recipe</label>
              <textarea
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                rows={2}
                placeholder="IMAGE RECIPE — fill [SUBJECT]..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:bg-white text-xs"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-white hover:bg-slate-100 text-slate-700 font-semibold px-4 py-2.5 rounded-lg border border-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-slate-900 text-white hover:bg-slate-800 px-6 py-2.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Save Entry</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
