import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import ImageUpload from '@/components/ImageUpload';
import ObjectDetectionDisplay from '@/components/ObjectDetectionDisplay';
import ConversationalAI from '@/components/ConversationalAI';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Car, Wrench, DollarSign, Clock } from 'lucide-react';

interface DetectedObject {
  label: string;
  confidence: number;
  bbox: [number, number, number, number];
}

const AutomotivePage = () => {
  const [analysisStep, setAnalysisStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([]);
  const [imageAnalysis, setImageAnalysis] = useState<string>('');

  // Simulated YOLO detection for automotive scenarios
  const simulateAutomotiveDetection = async (imageUrl: string): Promise<DetectedObject[]> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Common automotive damage/parts detection scenarios
    const automotiveObjects: DetectedObject[] = [
      { label: 'Front Bumper Damage', confidence: 0.89, bbox: [120, 180, 200, 120] },
      { label: 'Headlight', confidence: 0.94, bbox: [50, 160, 80, 60] },
      { label: 'Scratches', confidence: 0.76, bbox: [180, 200, 150, 80] },
      { label: 'License Plate', confidence: 0.92, bbox: [140, 280, 120, 40] },
      { label: 'Hood', confidence: 0.88, bbox: [80, 120, 240, 100] },
    ];

    // Randomly select 2-4 objects for variety
    const selectedObjects = automotiveObjects
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 2);

    return selectedObjects;
  };

  const handleImageAnalyze = async (imageUrl: string, file: File) => {
    setCurrentImage(imageUrl);
    setAnalysisStep('analyzing');

    try {
      const objects = await simulateAutomotiveDetection(imageUrl);
      setDetectedObjects(objects);
      setImageAnalysis(`Automotive analysis complete. Detected ${objects.length} components/issues in the vehicle image.`);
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
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Car className="h-12 w-12 text-cyber-glow" />
              <h1 className="text-4xl md:text-5xl font-bold text-gradient">
                Automotive Analysis
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced vehicle damage assessment and repair guidance powered by AI
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Wrench className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Damage Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  AI-powered identification of vehicle damage, scratches, dents, and component issues
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <DollarSign className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Cost Estimation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Instant repair cost estimates based on detected damage severity and parts needed
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Clock className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Repair Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Estimated repair timeframes and step-by-step repair process guidance
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Analysis Workflow */}
          <div className="space-y-8">
            {/* Step 1: Upload */}
            {analysisStep === 'upload' && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-glow text-primary-foreground">
                    Step 1
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Upload Vehicle Image</h2>
                </div>
                <ImageUpload onImageAnalyze={handleImageAnalyze} isAnalyzing={false} />
              </div>
            )}

            {/* Step 2: Analyzing */}
            {analysisStep === 'analyzing' && currentImage && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-blue text-primary-foreground">
                    Step 2
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Analyzing Vehicle</h2>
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
                        <div className="h-full bg-cyber-glow animate-pulse rounded-full" style={{ width: '75%' }} />
                      </div>
                      <p className="text-cyber-glow font-semibold">Running automotive AI analysis...</p>
                      <p className="text-sm text-muted-foreground">
                        Detecting damage, components, and assessing repair requirements
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 3: Results */}
            {analysisStep === 'results' && currentImage && detectedObjects.length > 0 && (
              <div className="space-y-8">
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-green text-primary-foreground">
                    Step 3
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Analysis Results</h2>
                </div>
                
                <ObjectDetectionDisplay imageUrl={currentImage} detections={detectedObjects} />
                
                <ConversationalAI 
                  imageAnalysis={imageAnalysis}
                  detectedObjects={detectedObjects}
                  industryMode="automotive"
                />
                
                <div className="text-center">
                  <button
                    onClick={resetAnalysis}
                    className="text-cyber-glow hover:text-cyber-gold transition-colors"
                  >
                    Analyze Another Image
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <ChatbotWidget />
    </div>
  );
};

export default AutomotivePage;