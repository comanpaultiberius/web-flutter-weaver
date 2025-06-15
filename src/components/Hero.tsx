
import React from 'react';
import { ArrowRight, Smartphone, Code, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
            Convert Any Website to Flutter App
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Transform your favorite websites into native Flutter apps with WebView integration. 
            No coding required - just paste, configure, and deploy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={onGetStarted}
              size="lg" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-blue-300 text-blue-100 hover:bg-blue-800/50 px-8 py-4 rounded-lg transition-all duration-300"
            >
              View Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Code className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Coding Required</h3>
              <p className="text-blue-200">Simply paste your URL and we'll generate a complete Flutter app</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Native Performance</h3>
              <p className="text-blue-200">Flutter WebView provides smooth, native-like experience</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Instant Deploy</h3>
              <p className="text-blue-200">Generate and download your app in minutes, not hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
