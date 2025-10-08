import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import ImageUpload from '@/components/ImageUpload';
import ObjectDetectionDisplay from '@/components/ObjectDetectionDisplay';
import ConversationalAI from '@/components/ConversationalAI';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, BookOpen, Lightbulb, Users } from 'lucide-react';

interface DetectedObject {
  label: string;
  confidence: number;
  bbox: [number, number, number, number];
}

const EducationPage = () => {
  const [analysisStep, setAnalysisStep] = useState<'upload' | 'analyzing' | 'results'>('upload');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([]);
  const [imageAnalysis, setImageAnalysis] = useState<string>('');

  // Simulated YOLO detection for educational scenarios
  const simulateEducationalDetection = async (imageUrl: string): Promise<DetectedObject[]> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2800));

    // Common educational object detection scenarios
    const educationalObjects: DetectedObject[] = [
      { label: 'Text Content', confidence: 0.92, bbox: [80, 100, 200, 150] },
      { label: 'Diagram/Chart', confidence: 0.88, bbox: [150, 180, 160, 120] },
      { label: 'Mathematical Formula', confidence: 0.85, bbox: [100, 250, 180, 80] },
      { label: 'Scientific Instrument', confidence: 0.90, bbox: [250, 120, 100, 100] },
      { label: 'Educational Symbol', confidence: 0.87, bbox: [60, 200, 80, 60] },
      { label: 'Learning Material', confidence: 0.89, bbox: [200, 160, 120, 100] },
    ];

    // Randomly select 3-5 objects for variety
    const selectedObjects = educationalObjects
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 3);

    return selectedObjects;
  };

  const handleImageAnalyze = async (imageUrl: string, file: File) => {
    setCurrentImage(imageUrl);
    setAnalysisStep('analyzing');

    try {
      const objects = await simulateEducationalDetection(imageUrl);
      setDetectedObjects(objects);
      setImageAnalysis(`Educational content analysis complete. Identified ${objects.length} learning elements and educational components.`);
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
              <GraduationCap className="h-12 w-12 text-cyber-glow" />
              <h1 className="text-4xl md:text-5xl font-bold text-gradient">
                Educational Analysis
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered learning assistant for educational content analysis and comprehension
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <BookOpen className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Content Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Intelligent analysis of textbooks, diagrams, formulas, and educational materials
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Lightbulb className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Concept Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Detailed explanations of complex concepts with simplified learning approaches
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-effect">
              <CardHeader className="text-center">
                <Users className="h-8 w-8 text-cyber-glow mx-auto mb-2" />
                <CardTitle className="text-lg">Study Assistance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Personalized study guides, quiz generation, and learning resource recommendations
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Subject Areas */}
          <Card className="mb-12 bg-card border-border glow-effect">
            <CardHeader>
              <CardTitle className="text-center text-cyber-glow">Supported Subject Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-cyber-gold">Mathematics</div>
                  <p className="text-xs text-muted-foreground mt-1">Equations, graphs, geometry</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-cyber-blue">Science</div>
                  <p className="text-xs text-muted-foreground mt-1">Biology, chemistry, physics</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-cyber-green">Engineering</div>
                  <p className="text-xs text-muted-foreground mt-1">Diagrams, blueprints, circuits</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-cyber-glow">Languages</div>
                  <p className="text-xs text-muted-foreground mt-1">Text analysis, literature</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Workflow */}
          <div className="space-y-8">
            {/* Step 1: Upload */}
            {analysisStep === 'upload' && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="default" className="bg-cyber-glow text-primary-foreground">
                    Step 1
                  </Badge>
                  <h2 className="text-2xl font-semibold text-foreground">Upload Educational Material</h2>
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
                  <h2 className="text-2xl font-semibold text-foreground">Analyzing Educational Content</h2>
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
                        <div className="h-full bg-cyber-glow animate-pulse rounded-full" style={{ width: '70%' }} />
                      </div>
                      <p className="text-cyber-glow font-semibold">Running educational content analysis...</p>
                      <p className="text-sm text-muted-foreground">
                        Identifying learning materials, concepts, and educational elements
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
                  <h2 className="text-2xl font-semibold text-foreground">Learning Analysis Results</h2>
                </div>
                
                <ObjectDetectionDisplay imageUrl={currentImage} detections={detectedObjects} />
                
                <ConversationalAI 
                  imageAnalysis={imageAnalysis}
                  detectedObjects={detectedObjects}
                  industryMode="education"
                />
                
                <div className="text-center">
                  <button
                    onClick={resetAnalysis}
                    className="text-cyber-glow hover:text-cyber-gold transition-colors"
                  >
                    Analyze More Content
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

export default EducationPage;