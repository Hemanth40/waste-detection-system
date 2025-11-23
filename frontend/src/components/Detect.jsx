import React, { useState, useRef } from 'react';
import ImageUpload from './ImageUpload.jsx';
import ResultDisplay from './ResultDisplay.jsx';
import { Recycle, Leaf, Upload, BarChart, Loader2, Sparkles, Zap, X, RotateCcw } from 'lucide-react';

const Detect = () => {
  const [results, setResults] = useState(null);
  const [imageWithBoxes, setImageWithBoxes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const imageUploadRef = useRef(null);

  const handleImageUpload = async (file) => {
    setLoading(true);
    setError(null);
    setResults(null);
    setImageWithBoxes(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Get token from localStorage for authentication
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Please login first to use detection features');
      }

      const response = await fetch('http://localhost:8000/detect', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      const apiResponse = await response.json();
      const data = apiResponse.data;

      // Transform backend response to match frontend expectations
      const transformedResults = {
        detections: data.detections.map(detection => ({
          class: detection.class_name,
          confidence: detection.confidence,
          count: detection.count,
          recyclability: detection.recyclable ? 'High' : 'Low',
          disposal_instructions: detection.disposal_instructions,
          gemini_analysis: detection.gemini_analysis
        })),
        total_items: data.total_items,
        recyclable_percentage: data.recyclable_percentage,
        summary: data.summary
      };

      setResults(transformedResults);
      // Use annotated image if available, otherwise use original uploaded image
      if (data.annotated_image_path) {
        setImageWithBoxes(`http://localhost:8000${data.annotated_image_path}`);
      } else {
        setImageWithBoxes(URL.createObjectURL(file));
      }

    } catch (err) {
      setError(err.message || 'Detection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setResults(null);
    setImageWithBoxes(null);
    setError(null);
    setLoading(false);
    if (imageUploadRef.current) {
      imageUploadRef.current.clearImage();
    }
  };

  const steps = [
    {
      icon: Upload,
      title: 'Upload Image',
      description: 'Select or drag & drop an image of mixed waste materials',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Sparkles,
      title: 'AI Analysis',
      description: 'Our advanced AI processes and analyzes the waste materials',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BarChart,
      title: 'Get Results',
      description: 'Receive detailed detection results and recyclability insights',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="relative overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '1s'}}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-subtle" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center shadow-medium">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900">
              AI Waste <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Detection</span>
            </h1>
            <div className="w-12 h-12 bg-gradient-to-r from-secondary-600 to-accent-600 rounded-full flex items-center justify-center shadow-medium">
              <Recycle className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-lg sm:text-xl text-neutral-600 max-w-3xl mx-auto mb-16">
            Upload an image of mixed waste to detect and count recyclable materials using advanced AI technology powered by YOLOv8
          </p>

          {/* How It Works */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="card p-6 text-center relative hover:shadow-large transition-all duration-300 group">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-medium group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    {step.description}
                  </p>
                  {index === 1 && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce-subtle">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16 bg-white/80 backdrop-blur-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-8">
            <div className="w-full max-w-lg">
              <ImageUpload ref={imageUploadRef} onImageUpload={handleImageUpload} />
            </div>

            {loading && (
              <div className="flex flex-col items-center space-y-4 py-8">
                <div className="relative">
                  <Loader2 className="w-16 h-16 text-primary-600 animate-spin" />
                  <div className="absolute inset-0 w-16 h-16 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full animate-ping opacity-20"></div>
                </div>
                <p className="text-lg text-neutral-600 font-medium">
                  Analyzing your waste image...
                </p>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-secondary-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-accent-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            )}

            {error && (
              <div className="w-full max-w-lg">
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-medium">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium">Detection Failed</p>
                      <p className="text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className={`w-full transition-all duration-500 ${
              results ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              {results && (
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <button
                      onClick={clearAll}
                      className="btn btn-outline px-6 py-3 rounded-full font-semibold border-2 border-neutral-400 text-neutral-600 hover:bg-neutral-50 hover:border-neutral-500 transition-all duration-200 flex items-center space-x-2"
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Clear & Upload New Image</span>
                    </button>
                  </div>
                  <ResultDisplay results={results} imageWithBoxes={imageWithBoxes} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Detect;
