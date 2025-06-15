
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, Code, Zap, Shield, Globe, Download } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Native Flutter Performance",
      description: "Get the smooth, native performance of Flutter with WebView integration for your web content."
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "No Code Required", 
      description: "Simply paste your URL and customize settings. No Flutter or mobile development experience needed."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Lightning Fast Generation",
      description: "Generate your complete Flutter app in under 60 seconds. Download and deploy immediately."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure & Reliable",
      description: "Built-in security features and reliable WebView implementation for production-ready apps."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Offline Support",
      description: "Optional offline caching to ensure your app works even without internet connection."
    },
    {
      icon: <Download className="h-8 w-8" />,
      title: "Ready to Deploy",
      description: "Generated apps are ready for Google Play Store and Apple App Store submission."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FlutterWebify?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform any website into a professional Flutter app with advanced features 
            and native performance in minutes, not months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
