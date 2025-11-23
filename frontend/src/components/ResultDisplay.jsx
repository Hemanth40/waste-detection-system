import React from 'react';
import { Recycle, Leaf, BarChart3, CheckCircle, TrendingUp, Award } from 'lucide-react';

const ResultDisplay = ({ results, imageWithBoxes }) => {
  if (!results) return null;

  const { detections, total_items, recyclable_percentage, summary } = results;

  const getRecyclabilityColor = (rate) => {
    if (rate >= 80) return 'text-green-600 bg-green-100';
    if (rate >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getRecyclabilityIcon = (rate) => {
    if (rate >= 80) return Award;
    if (rate >= 60) return TrendingUp;
    return BarChart3;
  };

  const RecyclabilityIcon = getRecyclabilityIcon(recyclable_percentage);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 px-6 py-3 rounded-full mb-4">
          <CheckCircle className="w-6 h-6 text-primary-600" />
          <span className="text-primary-800 font-semibold">Analysis Complete</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">
          Detection Results
        </h2>
        <p className="text-neutral-600">
          AI-powered analysis of your waste image
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image with Detections - Left Side */}
        <div className="card p-6 hover:shadow-large transition-all duration-300">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-medium">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">
                Image with Detections
              </h3>
              <p className="text-sm text-neutral-600">
                Visual analysis with bounding boxes
              </p>
            </div>
          </div>

          {imageWithBoxes ? (
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-large border-4 border-white">
                <img
                  src={imageWithBoxes}
                  alt="Detected waste"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-medium">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-neutral-800">AI Detected</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-64 bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-xl flex items-center justify-center shadow-medium">
              <div className="text-center">
                <Recycle className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-500 font-medium">
                  No image available
                </p>
                <p className="text-neutral-400 text-sm">
                  Processed image will appear here
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Detected Materials - Right Side */}
        <div className="card p-6 hover:shadow-large transition-all duration-300">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-medium">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">
                Detected Materials
              </h3>
              <p className="text-sm text-neutral-600">
                {detections.length} material types found
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
            {detections.map((detection, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-xl hover:shadow-medium transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-soft">
                      <Recycle className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <span className="font-medium text-neutral-800 capitalize">
                        {detection.class.replace('_', ' ')}
                      </span>
                      <div className="text-sm text-neutral-600">
                        Count: {detection.count} • Confidence: {(detection.confidence * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <span className={`font-bold text-xl px-3 py-1 rounded-lg ${
                    detection.recyclability === 'High' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    {detection.recyclability}
                  </span>
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-lg">🤖</span>
                    <h4 className="font-semibold text-neutral-800">
                      AI Analysis
                    </h4>
                  </div>
                  <p className="text-neutral-700 text-sm leading-relaxed">
                    {detection.gemini_analysis}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-600">
                      Disposal: {detection.disposal_instructions}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-neutral-200 pt-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-neutral-800">
                  Total Items
                </span>
              </div>
              <span className="font-bold text-primary-600 text-2xl">
                {total_items}
              </span>
            </div>
            <div className={`flex items-center justify-between p-4 rounded-xl ${getRecyclabilityColor(recyclable_percentage)}`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/50 rounded-lg flex items-center justify-center">
                  <RecyclabilityIcon className="w-5 h-5" />
                </div>
                <span className="font-semibold">
                  Recyclability Rate
                </span>
              </div>
              <span className="font-bold text-2xl">
                {recyclable_percentage}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="mt-8 card p-8 bg-gradient-to-r from-primary-50 via-secondary-50 to-accent-50 border-2 border-white/50">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-medium">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-4">
            Analysis Complete
          </h3>
          <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
            {summary}
          </p>
          <div className="flex justify-center space-x-8">
            <div className="text-center p-4 bg-white/50 rounded-xl">
              <div className="text-3xl font-bold text-primary-600 mb-1">
                {total_items}
              </div>
              <div className="text-sm text-neutral-600">
                Total Items
              </div>
            </div>
            <div className="text-center p-4 bg-white/50 rounded-xl">
              <div className="text-3xl font-bold text-accent-600 mb-1">
                {recyclable_percentage}%
              </div>
              <div className="text-sm text-neutral-600">
                Recyclability Rate
              </div>
            </div>
            <div className="text-center p-4 bg-white/50 rounded-xl">
              <div className="text-3xl font-bold text-secondary-600 mb-1">
                {detections.length}
              </div>
              <div className="text-sm text-neutral-600">
                Material Types
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
