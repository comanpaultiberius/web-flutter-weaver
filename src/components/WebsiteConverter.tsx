
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Download, Globe, Settings, Smartphone, Eye } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const WebsiteConverter = () => {
  const [url, setUrl] = useState('');
  const [appName, setAppName] = useState('');
  const [packageName, setPackageName] = useState('');
  const [enableOffline, setEnableOffline] = useState(false);
  const [enablePushNotifications, setEnablePushNotifications] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!url || !appName) {
      toast({
        title: "Missing Information",
        description: "Please provide both URL and app name.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "App Generated Successfully!",
        description: "Your Flutter app is ready for download.",
      });
    }, 3000);
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Convert Your Website Now
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Enter your website URL and customize your Flutter app settings. 
          We'll generate a complete app ready for deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              App Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="url">Website URL *</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={`transition-colors ${
                  url && !isValidUrl(url) ? 'border-red-500' : ''
                }`}
              />
              {url && !isValidUrl(url) && (
                <p className="text-sm text-red-500">Please enter a valid URL</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="appName">App Name *</Label>
              <Input
                id="appName"
                placeholder="My Awesome App"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="packageName">Package Name</Label>
              <Input
                id="packageName"
                placeholder="com.example.myapp"
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
              />
              <p className="text-sm text-gray-500">Leave empty for auto-generation</p>
            </div>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="basic">Basic Settings</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>
              
              <TabsContent value="basic" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Offline Support</Label>
                    <p className="text-sm text-gray-500">Cache content for offline viewing</p>
                  </div>
                  <Switch
                    checked={enableOffline}
                    onCheckedChange={setEnableOffline}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-gray-500">Enable push notification support</p>
                  </div>
                  <Switch
                    checked={enablePushNotifications}
                    onCheckedChange={setEnablePushNotifications}
                  />
                </div>
              </TabsContent>
              
              <TabsContent value="advanced" className="space-y-4">
                <p className="text-sm text-gray-500 text-center py-8">
                  Advanced settings coming soon...
                </p>
              </TabsContent>
            </Tabs>

            <Button 
              onClick={handleGenerate}
              disabled={!url || !appName || isGenerating}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating App...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Generate Flutter App
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Live Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded-lg p-6 h-96 flex items-center justify-center">
              {url && isValidUrl(url) ? (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{appName || 'Your App'}</h3>
                    <p className="text-sm text-gray-500">{url}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500">WebView Content</span>
                    </div>
                    <div className="bg-gray-100 h-32 rounded flex items-center justify-center">
                      <p className="text-sm text-gray-500">
                        {url} will load here
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500">
                  <Smartphone className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Enter a valid URL to see preview</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WebsiteConverter;
