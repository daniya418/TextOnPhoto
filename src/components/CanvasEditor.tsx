import React, { useEffect, useRef, useState, useCallback } from 'react';
import { fabric } from 'fabric';
import { saveAs } from 'file-saver';
import type { TextStyle, CanvasSettings } from '../types';
import { isRTLLanguage, detectLanguage } from '../types';

interface CanvasEditorProps {
  textStyle: TextStyle;
  backgroundImage?: string;
  canvasSettings: CanvasSettings;
  onTextSelect: (text: string) => void;
  addTextTrigger: number;
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({
  textStyle,
  backgroundImage,
  canvasSettings,
  onTextSelect,
  addTextTrigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const [selectedObject, setSelectedObject] = useState<fabric.Object | null>(null);

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (canvasRef.current && !fabricCanvasRef.current) {
      try {
        // Small delay to ensure DOM is ready
        const initCanvas = () => {
          if (!canvasRef.current || fabricCanvasRef.current) return;
          
          // Ensure canvas element has dimensions
          const canvasElement = canvasRef.current;
          canvasElement.width = canvasSettings.width;
          canvasElement.height = canvasSettings.height;

          const canvas = new fabric.Canvas(canvasElement, {
            width: canvasSettings.width,
            height: canvasSettings.height,
            backgroundColor: '#f8f9fa',
            selection: true,
            preserveObjectStacking: true,
          });

          fabricCanvasRef.current = canvas;
          console.log('Fabric.js canvas initialized successfully', canvas);

          // Handle object selection
          canvas.on('selection:created', (e: any) => {
            const activeObject = e.selected?.[0];
            setSelectedObject(activeObject);
            if (activeObject && activeObject.type === 'i-text') {
              onTextSelect(activeObject.text || '');
            }
          });

          canvas.on('selection:updated', (e: any) => {
            const activeObject = e.selected?.[0];
            setSelectedObject(activeObject);
            if (activeObject && activeObject.type === 'i-text') {
              onTextSelect(activeObject.text || '');
            }
          });

          canvas.on('selection:cleared', () => {
            setSelectedObject(null);
            onTextSelect('');
          });

          // Handle text editing
          canvas.on('text:changed', (e: any) => {
            const textObject = e.target;
            if (textObject && textObject.text) {
              onTextSelect(textObject.text);
              
              // Auto-detect language and apply RTL if needed
              const language = detectLanguage(textObject.text);
              if (isRTLLanguage(language)) {
                textObject.set('direction', 'rtl');
                canvas.renderAll();
              }
            }
          });
        };

        setTimeout(initCanvas, 10);
      } catch (error) {
        console.error('Failed to initialize Fabric.js canvas:', error);
      }

      return () => {
        if (fabricCanvasRef.current) {
          fabricCanvasRef.current.dispose();
          fabricCanvasRef.current = null;
        }
      };
    }
  }, [canvasSettings, onTextSelect]);

  // Update canvas size
  useEffect(() => {
    if (fabricCanvasRef.current) {
      const canvas = fabricCanvasRef.current;
      canvas.setWidth(canvasSettings.width);
      canvas.setHeight(canvasSettings.height);
      canvas.backgroundColor = canvasSettings.backgroundColor;
      canvas.renderAll();
    }
  }, [canvasSettings]);

  // Update background image
  useEffect(() => {
    if (fabricCanvasRef.current && backgroundImage) {
      console.log('Loading background image:', backgroundImage);
      fabric.Image.fromURL(backgroundImage, (img) => {
        if (fabricCanvasRef.current && img) {
          console.log('Background image loaded, original size:', img.width, 'x', img.height);
          
          // Scale image to fit canvas while maintaining aspect ratio
          const canvas = fabricCanvasRef.current;
          const canvasWidth = canvas.getWidth();
          const canvasHeight = canvas.getHeight();
          
          // Calculate scale to fit the entire canvas
          const scaleX = canvasWidth / img.width!;
          const scaleY = canvasHeight / img.height!;
          const scale = Math.max(scaleX, scaleY); // Use max to fill the canvas
          
          // Scale and center the image
          img.set({
            scaleX: scale,
            scaleY: scale,
            left: canvasWidth / 2,
            top: canvasHeight / 2,
            originX: 'center',
            originY: 'center',
            selectable: false,
            evented: false,
            crossOrigin: 'anonymous'
          });

          canvas.setBackgroundImage(img, () => {
            canvas.renderAll();
            console.log('Background image set successfully');
          });
        } else {
          console.error('Failed to load background image');
        }
      }, { crossOrigin: 'anonymous' });
    } else if (fabricCanvasRef.current && !backgroundImage) {
      fabricCanvasRef.current.backgroundImage = undefined;
      fabricCanvasRef.current.renderAll();
    }
  }, [backgroundImage]);

  // Update selected text object with new style
  useEffect(() => {
    if (fabricCanvasRef.current && selectedObject && selectedObject.type === 'i-text') {
      const textObject = selectedObject as fabric.IText;
      
      // Apply text style to selected object
      textObject.set({
        fontFamily: textStyle.fontFamily,
        fontSize: textStyle.fontSize,
        fontWeight: textStyle.fontWeight,
        fontStyle: textStyle.fontStyle as 'normal' | 'italic',
        fill: textStyle.fill,
        stroke: textStyle.stroke,
        strokeWidth: textStyle.strokeWidth,
        textAlign: textStyle.textAlign,
        underline: textStyle.underline,
        linethrough: textStyle.linethrough,
        overline: textStyle.overline,
        shadow: textStyle.shadow.blur > 0 ? new fabric.Shadow({
          color: textStyle.shadow.color,
          blur: textStyle.shadow.blur,
          offsetX: textStyle.shadow.offsetX,
          offsetY: textStyle.shadow.offsetY,
        }) : undefined,
      });

      fabricCanvasRef.current.renderAll();
    }
  }, [textStyle, selectedObject]);

  // Add new text to canvas
  const addText = useCallback(() => {
    console.log('addText called, canvas exists:', !!fabricCanvasRef.current);
    if (fabricCanvasRef.current) {
      try {
        const text = new fabric.IText('Click to edit text', {
          left: canvasSettings.width / 2,
          top: canvasSettings.height / 2,
          fontFamily: textStyle.fontFamily,
          fontSize: textStyle.fontSize,
          fontWeight: textStyle.fontWeight,
          fontStyle: textStyle.fontStyle as 'normal' | 'italic',
          fill: textStyle.fill,
          stroke: textStyle.stroke || undefined,
          strokeWidth: textStyle.strokeWidth,
          textAlign: textStyle.textAlign,
          underline: textStyle.underline,
          linethrough: textStyle.linethrough,
          overline: textStyle.overline,
          shadow: textStyle.shadow.blur > 0 ? new fabric.Shadow({
            color: textStyle.shadow.color,
            blur: textStyle.shadow.blur,
            offsetX: textStyle.shadow.offsetX,
            offsetY: textStyle.shadow.offsetY,
          }) : undefined,
          originX: 'center',
          originY: 'center',
          selectable: true,
          editable: true,
          hasControls: true,
          hasBorders: true,
          borderColor: '#1677ff',
          cornerColor: '#1677ff',
          cornerStyle: 'circle',
          cornerSize: 8,
          transparentCorners: false
        });

        console.log('Adding text object to canvas');
        fabricCanvasRef.current.add(text);
        fabricCanvasRef.current.setActiveObject(text);
        fabricCanvasRef.current.renderAll();
        
        // Enter editing mode immediately
        setTimeout(() => {
          text.enterEditing();
          text.selectAll();
        }, 100);
        
        console.log('Text added successfully');
      } catch (error) {
        console.error('Error adding text:', error);
      }
    } else {
      console.error('Canvas not initialized');
    }
  }, [textStyle, canvasSettings]);

  // Handle add text trigger from parent
  useEffect(() => {
    console.log('addTextTrigger changed:', addTextTrigger);
    if (addTextTrigger > 0) {
      console.log('Calling addText function');
      addText();
    }
  }, [addTextTrigger, addText]);

  // Export canvas as image
  const exportCanvas = useCallback((format: 'png' | 'jpg') => {
    if (fabricCanvasRef.current) {
      const dataURL = fabricCanvasRef.current.toDataURL({
        format: format === 'jpg' ? 'jpeg' : 'png',
        quality: 0.9,
        multiplier: 2, // Higher resolution
      });

      // Convert data URL to blob and download
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const filename = `text-on-photo-${Date.now()}.${format}`;
            saveAs(blob, filename);
          }
        }, `image/${format === 'jpg' ? 'jpeg' : 'png'}`, 0.9);
      };
      
      img.src = dataURL;
    }
  }, []);

  // Expose exportCanvas to parent
  useEffect(() => {
    (window as any).canvasExport = exportCanvas;
  }, [exportCanvas]);

  return (
    <div 
      className="canvas-container" 
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px',
        padding: '20px'
      }}
    >
      <canvas
        ref={canvasRef}
        width={canvasSettings.width}
        height={canvasSettings.height}
        style={{ 
          maxWidth: '100%', 
          maxHeight: '100%',
          border: '2px solid #1677ff',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          cursor: 'crosshair'
        }}
      />
      {!fabricCanvasRef.current && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#666',
          fontSize: '16px'
        }}>
          Loading canvas...
        </div>
      )}
    </div>
  );
};

export default CanvasEditor;