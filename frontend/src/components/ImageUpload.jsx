import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Camera, CheckCircle } from 'lucide-react';

const ImageUpload = React.forwardRef(({ onImageUpload }, ref) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef(null);

  // Expose clearImage function to parent component
  React.useImperativeHandle(ref, () => ({
    clearImage: () => {
      setPreview(null);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }));

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
      onImageUpload(file);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  const clearImage = () => {
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
          dragActive
            ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50 scale-105'
            : 'border-neutral-300 hover:border-primary-400 hover:bg-gradient-to-br hover:from-neutral-50 hover:to-primary-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />

        {!preview ? (
          <div className="space-y-6">
            <div className="relative">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full flex items-center justify-center shadow-medium">
                <Upload className="w-10 h-10 text-primary-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center animate-bounce-subtle">
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <p className="text-xl font-semibold text-neutral-700 mb-2">
                Drag & drop an image here, or click to select
              </p>
              <p className="text-neutral-500">
                Supports JPG, PNG, and other image formats up to 10MB
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={onButtonClick}
                className="btn btn-primary px-8 py-3 rounded-full font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-1 transition-all duration-200"
              >
                <ImageIcon className="w-5 h-5 mr-2" />
                Choose File
              </button>
              <button
                onClick={onButtonClick}
                className="btn btn-outline px-8 py-3 rounded-full font-semibold border-2 border-secondary-600 text-secondary-600 hover:bg-secondary-50"
              >
                <Camera className="w-5 h-5 mr-2" />
                Take Photo
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative inline-block group">
              <img
                src={preview}
                alt="Preview"
                className="max-w-full h-64 object-cover rounded-xl shadow-large border-4 border-white"
              />
              <button
                onClick={clearImage}
                className="absolute -top-3 -right-3 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-200 shadow-medium hover:shadow-large transform hover:scale-110"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-800">Image uploaded successfully!</p>
                  <p className="text-sm text-green-600">Processing with AI...</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

export default ImageUpload;
