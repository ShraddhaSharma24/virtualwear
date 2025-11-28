import React, { useRef, useState } from 'react';
import { UploadCloud, X, FileImage } from 'lucide-react';
import { useAppStore } from '../../../store/useAppStore';

export const GarmentInputSection = () => {
  const { garment, setGarmentDescription, addGarmentImage, removeGarmentImage } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach((file: File) => {
         if (file.type.startsWith('image/')) {
             addGarmentImage(file);
         }
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
        Array.from(e.target.files).forEach((file: File) => {
            addGarmentImage(file);
        });
    }
  };

  return (
    <div className="space-y-4 p-4 border-b border-gray-100">
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">1. Garment</h3>
      
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={garment.description}
          onChange={(e) => setGarmentDescription(e.target.value)}
          placeholder="e.g. Red silk summer dress with floral patterns..."
          className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 min-h-[80px] p-2 border bg-gray-50"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">Reference Images</label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-lg p-4 transition-colors cursor-pointer flex flex-col items-center justify-center text-center
            ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50'}
          `}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            multiple 
            onChange={handleFileSelect}
          />
          <UploadCloud className={`w-8 h-8 mb-2 ${isDragging ? 'text-indigo-500' : 'text-gray-400'}`} />
          <p className="text-xs text-gray-500">
            <span className="font-medium text-indigo-600">Click to upload</span> or drag and drop
          </p>
        </div>

        {/* File List */}
        {garment.images.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {garment.images.map((file, idx) => (
              <div key={idx} className="relative group rounded-md overflow-hidden border border-gray-200">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    {/* Simulated preview URL - in real app use URL.createObjectURL */}
                    <FileImage className="w-6 h-6 text-gray-400" />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                    onClick={(e) => { e.stopPropagation(); removeGarmentImage(idx); }}
                    className="p-1 rounded-full bg-white text-red-600 hover:bg-red-50"
                   >
                     <X className="w-4 h-4" />
                   </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-1 truncate text-[10px] text-gray-600">
                    {file.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};