import React, { useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface DetectedObject {
  label: string;
  confidence: number;
  bbox: [number, number, number, number]; // [x, y, width, height]
}

interface ObjectDetectionDisplayProps {
  imageUrl: string;
  detections: DetectedObject[];
}

const ObjectDetectionDisplay: React.FC<ObjectDetectionDisplayProps> = ({ imageUrl, detections }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const drawDetections = () => {
      const canvas = canvasRef.current;
      const img = imgRef.current;
      if (!canvas || !img) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size to match image
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw bounding boxes
      detections.forEach((detection, index) => {
        const [x, y, width, height] = detection.bbox;
        
        // Set style
        ctx.strokeStyle = `hsl(${(index * 60) % 360}, 70%, 50%)`;
        ctx.lineWidth = 3;
        ctx.fillStyle = `hsl(${(index * 60) % 360}, 70%, 50%, 0.2)`;
        
        // Draw rectangle
        ctx.fillRect(x, y, width, height);
        ctx.strokeRect(x, y, width, height);
        
        // Draw label
        ctx.fillStyle = `hsl(${(index * 60) % 360}, 70%, 50%)`;
        ctx.font = '16px monospace';
        ctx.fillText(
          `${detection.label} (${(detection.confidence * 100).toFixed(1)}%)`,
          x,
          y - 5
        );
      });
    };

    if (imgRef.current?.complete) {
      drawDetections();
    }
  }, [detections, imageUrl]);

  return (
    <Card className="w-full max-w-4xl mx-auto bg-card border-border glow-effect">
      <CardHeader>
        <CardTitle className="text-cyber-glow flex items-center gap-2">
          Detection Results
          <Badge variant="secondary">{detections.length} objects detected</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Analyzed"
            className="w-full max-h-96 object-contain rounded-lg"
            onLoad={() => {
              const canvas = canvasRef.current;
              const img = imgRef.current;
              if (canvas && img) {
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
              }
            }}
          />
          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{
              maxHeight: '384px',
              objectFit: 'contain'
            }}
          />
        </div>
        
        {detections.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {detections.map((detection, index) => (
              <Badge
                key={index}
                variant="outline"
                className="p-2 justify-between"
                style={{
                  borderColor: `hsl(${(index * 60) % 360}, 70%, 50%)`,
                  color: `hsl(${(index * 60) % 360}, 70%, 50%)`
                }}
              >
                <span>{detection.label}</span>
                <span className="text-xs opacity-70">
                  {(detection.confidence * 100).toFixed(1)}%
                </span>
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ObjectDetectionDisplay;