import { useState, useCallback, useEffect } from 'react';
import { Layout } from 'antd';
import CanvasEditor from './components/CanvasEditor';
import Toolbar from './components/Toolbar';
import ImageUploader from './components/ImageUploader';
import ErrorBoundary from './components/ErrorBoundary';
import { DEFAULT_TEXT_STYLE, LANGUAGE_FONTS } from './types';
import type { TextStyle, CanvasSettings } from './types';
import { fontLoader } from './utils/fontLoader';

const { Sider, Content } = Layout;

function App() {
  const [textStyle, setTextStyle] = useState<TextStyle>(DEFAULT_TEXT_STYLE);
  const [backgroundImage, setBackgroundImage] = useState<string>('');
  const [selectedText, setSelectedText] = useState<string>('');
  const [addTextTrigger, setAddTextTrigger] = useState<number>(0);
  
  const [canvasSettings] = useState<CanvasSettings>({
    width: 800,
    height: 600,
    backgroundColor: '#ffffff',
  });

  // Preload default fonts
  useEffect(() => {
    fontLoader.loadFonts(LANGUAGE_FONTS.english);
  }, []);

  const handleTextStyleChange = useCallback((newStyle: Partial<TextStyle>) => {
    setTextStyle(prev => ({ ...prev, ...newStyle }));
  }, []);

  const handleImageSelect = useCallback((imageUrl: string, _file: File) => {
    setBackgroundImage(imageUrl);
  }, []);

  const handleClearImage = useCallback(() => {
    setBackgroundImage('');
  }, []);

  const handleAddText = useCallback(() => {
    setAddTextTrigger(prev => prev + 1);
  }, []);

  const handleExport = useCallback((format: 'png' | 'jpg') => {
    if ((window as any).canvasExport) {
      (window as any).canvasExport(format);
    }
  }, []);

  const handleTextSelect = useCallback((text: string) => {
    setSelectedText(text);
  }, []);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Left Sidebar - Controls */}
      <Sider width={360} theme="light" className="app-sidebar">
        <div className="app-header">
          <h1>Text on Photo</h1>
          <p>Multi-language text editor</p>
        </div>
        
        <ImageUploader
          onImageSelect={handleImageSelect}
          selectedImage={backgroundImage}
          onClearImage={handleClearImage}
        />
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <Toolbar
            textStyle={textStyle}
            onTextStyleChange={handleTextStyleChange}
            onAddText={handleAddText}
            onExport={handleExport}
            selectedText={selectedText}
          />
        </div>
      </Sider>

      {/* Main Canvas Area */}
      <Content className="canvas-area">
        <ErrorBoundary>
          <CanvasEditor
            textStyle={textStyle}
            backgroundImage={backgroundImage}
            canvasSettings={canvasSettings}
            onTextSelect={handleTextSelect}
            addTextTrigger={addTextTrigger}
          />
        </ErrorBoundary>
      </Content>
    </Layout>
  );
}

export default App;
