import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import ImageUpload from '@/components/ImageUpload';
import ObjectDetectionDisplay from '@/components/ObjectDetectionDisplay';
import ConversationalAI from '@/components/ConversationalAI';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Stethoscope, Eye, AlertTriangle } from 'lucide-react';

interface DetectedObject {
  label: string;
  confidence: number;
  bbox: [number, number, number, number];
}

const MedicalPage = () => {
  const [analysisStep, setAnalysisStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([]);
  const [imageAnalysis, setImageAnalysis] = useState<string>('');

  // Simulated YOLO detection for medical scenarios
  const simulateMedicalDetection = async (imageUrl: string): Promise<DetectedObject[]> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3500));

    // Common medical imaging detection scenarios (educational purposes only)
    const medicalObjects: DetectedObject[] = [
      { label: 'Anatomical Structure', confidence: 0.91, bbox: [100, 120, 180, 160] },
      { label: 'Tissue Region', confidence: 0.87, bbox: [60, 200, 120, 100] },
      { label: 'Medical Device', confidence: 0.93, bbox: [220, 150, 80, 60] },
      { label: 'Anatomical Landmark', confidence: 0.89, bbox: [150, 180, 100, 80] },
      { label: 'Region of Interest', confidence: 0.85, bbox: [180, 120, 140, 120] },
    ];

    // Randomly select 2-4 objects for variety
    const selectedObjects = medicalObjects
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 2);

    return selectedObjects;
  };

  const handleImageAnalyze = async (imageUrl: string, file: File) => {
    setCurrentImage(imageUrl);
    setAnalysisStep('analyzing');

    try {
      const objects = await simulateMedicalDetection(imageUrl);
      setDetectedObjects(objects);
      setImageAnalysis(`Medical imaging analysis complete. Identified ${objects.length} anatomical structures/features in the medical image.`);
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
              <Heart className="h-12 w-12 text-cyber-glow" />
              <h1 className="text-4xl md:text-5xl font-bold text-gradient">
                Medical Imaging Analysis
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Educational medical image analysis for learning and research purposes
            </p>
            
            {/* Medical Disclaimer */}
            {/* <Card className="mt-6 bg-destructive/10 border-destructive/30 max-w-3xl mx-auto">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <span className="font-semibold text-destructive">Medical Disclaimer</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  This tool is for educational purposes only. It does not provide medical diagnosis, 
                  treatment recommendations, or replace professional medical consultation. 
                  Always consult qualified healthcare professionals for medical advice.
                </p>
              </CardContent>
            </Card> */}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Eye className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Structure Identification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  AI-powered identification of anatomical structures and medical imaging features
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Stethoscope className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Educational Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Detailed explanations of identified structures for medical education
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Heart className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Resource Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Links to medical resources, research papers, and educational materials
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
                  <h2 className="text-2xl font-semibold text-foreground">Upload Medical Image</h2>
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
                  <h2 className="text-2xl font-semibold text-foreground">Analyzing Medical Image</h2>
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
                        <div className="h-full bg-cyber-glow animate-pulse rounded-full" style={{ width: '85%' }} />
                      </div>
                      <p className="text-cyber-glow font-semibold">Running medical imaging analysis...</p>
                      <p className="text-sm text-muted-foreground">
                        Identifying anatomical structures and medical features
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
                  industryMode="medical"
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

export default MedicalPage;