import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onImageAnalyze: (imageUrl: string, file: File) => void;
  isAnalyzing: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageAnalyze, isAnalyzing }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result as string);
          setUploadedFile(file);
        };
        reader.readAsDataURL(file);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload an image file.",
          variant: "destructive",
        });
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.bmp']
    },
    multiple: false
  });

  const clearImage = () => {
    setPreview(null);
    setUploadedFile(null);
  };

  const analyzeImage = () => {
    if (preview && uploadedFile) {
      onImageAnalyze(preview, uploadedFile);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card border-border glow-effect">
      <CardContent className="p-6">
        {!preview ? (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
              isDragActive
                ? 'border-cyber-glow bg-cyber-glow/10'
                : 'border-border hover:border-cyber-glow/50 hover:bg-cyber-glow/5'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-cyber-glow" />
            <h3 className="text-lg font-semibold mb-2 text-foreground">
              Upload Your Image
            </h3>
            <p className="text-muted-foreground mb-4">
              Drag & drop an image here, or click to select
            </p>
            <Button variant="cyber" size="lg">
              <ImageIcon className="h-4 w-4 mr-2" />
              Choose Image
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <img
                src={preview}
                alt="Preview"
                className="w-full max-h-96 object-contain rounded-lg border border-border"
              />
              <Button
                onClick={clearImage}
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={analyzeImage}
                disabled={isAnalyzing}
                variant="cyber"
                size="lg"
                className="flex-1"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Image"}
              </Button>
              <Button onClick={clearImage} variant="outline">
                Upload New
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ImageUpload;