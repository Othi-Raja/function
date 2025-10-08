import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import ImageUpload from '@/components/ImageUpload';
import ObjectDetectionDisplay from '@/components/ObjectDetectionDisplay';
import ConversationalAI from '@/components/ConversationalAI';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, Zap, Shield, Cpu, Car, Heart, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DetectedObject {
  label: string;
  confidence: number;
  bbox: [number, number, number, number];
}

const Index = () => {
  const [analysisStep, setAnalysisStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([]);
  const [imageAnalysis, setImageAnalysis] = useState<string>('');
  const [selectedMode, setSelectedMode] = useState<string>('general');

  // Simulated YOLO detection
  const simulateGeneralDetection = async (imageUrl: string): Promise<DetectedObject[]> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2500));

    // General object detection scenarios
    const generalObjects: DetectedObject[] = [
      { label: 'Object', confidence: 0.91, bbox: [100, 120, 150, 100] },
      { label: 'Structure', confidence: 0.88, bbox: [200, 150, 120, 90] },
      { label: 'Element', confidence: 0.85, bbox: [80, 200, 100, 80] },
      { label: 'Component', confidence: 0.92, bbox: [250, 180, 80, 70] },
      { label: 'Feature', confidence: 0.87, bbox: [150, 250, 110, 60] },
    ];

    // Randomly select 2-4 objects for variety
    const selectedObjects = generalObjects
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 2);

    return selectedObjects;
  };

  const handleImageAnalyze = async (imageUrl: string, file: File) => {
    setCurrentImage(imageUrl);
    setAnalysisStep('analyzing');

    try {
      const objects = await simulateGeneralDetection(imageUrl);
      setDetectedObjects(objects);
      setImageAnalysis(`Visual analysis complete. Detected ${objects.length} objects/elements in the uploaded image.`);
      setAnalysisStep('results');
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysisStep('upload');
    }
  };

  const resetAnalysis = () => {
    setAnalysisStep('upload');
    setCurrentImage(null);
    setDetectedObjects([]);
    setImageAnalysis('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Brain className="h-16 w-16 text-cyber-glow animate-pulse" />
              <h1 className="text-5xl md:text-7xl font-bold text-gradient">
                VisioLink
              </h1>
            </div>
            <p className="text-2xl md:text-3xl text-cyber-gold font-semibold mb-4">
              Your Visual AI Assistant
            </p>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Advanced image analysis powered by cutting-edge AI. Upload any image, get instant object detection, 
              and engage with our conversational AI for detailed insights and assistance.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <Card className="bg-card border-border glow-effect text-center">
              <CardContent className="p-6">
                <Zap className="h-12 w-12 text-cyber-glow mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Instant Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Real-time object detection with YOLO-powered AI
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect text-center">
              <CardContent className="p-6">
                <Brain className="h-12 w-12 text-cyber-blue mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Smart Conversation</h3>
                <p className="text-sm text-muted-foreground">
                  AI assistant that remembers and learns from interactions
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect text-center">
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-cyber-green mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Industry Specific</h3>
                <p className="text-sm text-muted-foreground">
                  Specialized analysis modes for different industries
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect text-center">
              <CardContent className="p-6">
                <Cpu className="h-12 w-12 text-cyber-gold mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Advanced Tech</h3>
                <p className="text-sm text-muted-foreground">
                  State-of-the-art computer vision and NLP technologies
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Industry Mode Selection */}
          <Card className="mb-12 bg-card border-border glow-effect">
            <CardHeader>
              <CardTitle className="text-center text-cyber-glow">Choose Your Analysis Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Button asChild variant="cyber" className="h-24 flex-col gap-2">
                  <Link to="/automotive">
                    <Car className="h-8 w-8" />
                    <div className="text-center">
                      <div className="font-semibold">Automotive</div>
                      <div className="text-xs opacity-80">Vehicle damage & repair</div>
                    </div>
                  </Link>
                </Button>
                
                <Button asChild variant="electric" className="h-24 flex-col gap-2">
                  <Link to="/medical">
                    <Heart className="h-8 w-8" />
                    <div className="text-center">
                      <div className="font-semibold">Medical</div>
                      <div className="text-xs opacity-80">Medical imaging analysis</div>
                    </div>
                  </Link>
                </Button>
                
                <Button asChild variant="neon" className="h-24 flex-col gap-2">
                  <Link to="/education">
                    <GraduationCap className="h-8 w-8" />
                    <div className="text-center">
                      <div className="font-semibold">Education</div>
                      <div className="text-xs opacity-80">Learning & study assistance</div>
                    </div>
                  </Link>
                </Button>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Or try our general analysis mode below
                </p>
                <Select value={selectedMode} onValueChange={setSelectedMode}>
                  <SelectTrigger className="w-48 mx-auto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Analysis</SelectItem>
                    <SelectItem value="automotive">Automotive Mode</SelectItem>
                    <SelectItem value="medical">Medical Mode</SelectItem>
                    <SelectItem value="education">Education Mode</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Section */}
          <div className="space-y-8">
            {/* Step 1: Upload */}
            {analysisStep === 'upload' && (
              <div>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-glow text-primary-foreground">
                    Step 1
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Upload Your Image</h2>
                </div>
                <ImageUpload onImageAnalyze={handleImageAnalyze} isAnalyzing={false} />
              </div>
            )}

            {/* Step 2: Analyzing */}
            {analysisStep === 'analyzing' && currentImage && (
              <div>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-blue text-primary-foreground">
                    Step 2
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Analyzing Image</h2>
                </div>
                <Card className="w-full max-w-2xl mx-auto bg-card border-border glow-effect">
                  <CardContent className="p-8 text-center">
                    <img
                      src={currentImage}
                      alt="Analyzing"
                      className="w-full max-h-96 object-contain rounded-lg mb-6 border border-border"
                    />
                    <div className="space-y-4">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-cyber-glow animate-pulse rounded-full" style={{ width: '60%' }} />
                      </div>
                      <p className="text-cyber-glow font-semibold">Running AI visual analysis...</p>
                      <p className="text-sm text-muted-foreground">
                        Processing image with advanced computer vision algorithms
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 3: Results */}
            {analysisStep === 'results' && currentImage && detectedObjects.length > 0 && (
              <div className="space-y-8">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-green text-primary-foreground">
                    Step 3
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Analysis Complete</h2>
                </div>
                
                <ObjectDetectionDisplay imageUrl={currentImage} detections={detectedObjects} />
                
                <ConversationalAI 
                  imageAnalysis={imageAnalysis}
                  detectedObjects={detectedObjects}
                  industryMode={selectedMode}
                />
                
                <div className="text-center space-y-4">
                  <button
                    onClick={resetAnalysis}
                    className="text-cyber-glow hover:text-cyber-gold transition-colors"
                  >
                    Analyze Another Image
                  </button>
                  
                  <div className="flex justify-center gap-4">
                    <Button asChild variant="outline">
                      <Link to="/automotive">
                        Try Automotive Mode
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/map">
                        Find Services
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CTA Section */}
          {analysisStep === 'upload' && (
            <div className="mt-16 text-center">
              <Card className="max-w-2xl mx-auto bg-gradient-to-br from-cyber-glow/10 to-cyber-blue/10 border-cyber-glow/30">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gradient mb-4">
                    Ready to Get Started?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Upload an image above or explore our specialized industry modes for targeted analysis.
                  </p>
                  <div className="flex justify-center gap-4">
                    <Button asChild variant="cyber">
                      <Link to="/automotive">
                        <Car className="h-4 w-4 mr-2" />
                        Automotive Analysis
                      </Link>
                    </Button>
                    <Button asChild variant="electric">
                      <Link to="/map">
                        <ArrowRight className="h-4 w-4 mr-2" />
                        Find Services
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
      <ChatbotWidget />
    </div>
  );
};

export default Index;
