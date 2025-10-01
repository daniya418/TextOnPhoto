import React, { useState, useEffect } from 'react';
import { 
  Button, 
  Select, 
  Slider, 
  ColorPicker, 
  Input, 
  Space, 
  Divider,
  Row,
  Col,
  Typography,
  Card
} from 'antd';
import {
  FontSizeOutlined,
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
  BgColorsOutlined,
  DownloadOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import type { TextStyle, FontConfig } from '../types';
import { LANGUAGE_FONTS, detectLanguage, isRTLLanguage } from '../types';
import { fontLoader } from '../utils/fontLoader';

const { Title } = Typography;

interface ToolbarProps {
  textStyle: TextStyle;
  onTextStyleChange: (style: Partial<TextStyle>) => void;
  onAddText: () => void;
  onExport: (format: 'png' | 'jpg') => void;
  selectedText?: string;
}

const Toolbar: React.FC<ToolbarProps> = ({
  textStyle,
  onTextStyleChange,
  onAddText,
  onExport,
  selectedText = '',
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('english');
  const [availableFonts, setAvailableFonts] = useState<FontConfig[]>([]);
  const [fontLoading, setFontLoading] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const detectedLang = detectLanguage(selectedText);
    if (detectedLang !== currentLanguage) {
      setCurrentLanguage(detectedLang);
      setAvailableFonts(LANGUAGE_FONTS[detectedLang] || LANGUAGE_FONTS.english);
    }
  }, [selectedText, currentLanguage]);

  useEffect(() => {
    // Preload fonts for current language
    if (availableFonts.length > 0) {
      fontLoader.loadFonts(availableFonts);
    }
  }, [availableFonts]);

  const handleFontChange = async (fontFamily: string) => {
    const fontConfig = availableFonts.find(f => f.family === fontFamily);
    if (fontConfig) {
      setFontLoading(prev => ({ ...prev, [fontFamily]: true }));
      try {
        await fontLoader.loadFont(fontConfig);
        onTextStyleChange({ fontFamily });
      } catch (error) {
        console.error('Failed to load font:', error);
      } finally {
        setFontLoading(prev => ({ ...prev, [fontFamily]: false }));
      }
    }
  };

  const handleAlignmentChange = (alignment: 'left' | 'center' | 'right') => {
    // Handle RTL languages
    if (isRTLLanguage(currentLanguage)) {
      const rtlAlignment = alignment === 'left' ? 'right' : 
                          alignment === 'right' ? 'left' : 'center';
      onTextStyleChange({ textAlign: rtlAlignment });
    } else {
      onTextStyleChange({ textAlign: alignment });
    }
  };

  return (
    <div>
      {/* Add Text Button */}
      <div className="control-section">
        <Button
          type="primary"
          size="large"
          block
          icon={<FontSizeOutlined />}
          onClick={() => {
            console.log('Add Text button clicked');
            onAddText();
          }}
        >
          Add Text
        </Button>
      </div>

      {/* Font Selection */}
      <div className="control-section">
        <h3>
          <FontSizeOutlined />
          Font & Typography
        </h3>
        
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Font Family
            </label>
            <Select
              value={textStyle.fontFamily}
              onChange={handleFontChange}
              style={{ width: '100%' }}
              size="large"
            >
              {availableFonts.map((font) => (
                <Select.Option key={font.family} value={font.family}>
                  {font.family}
                  {fontLoading[font.family] && ' (Loading...)'}
                </Select.Option>
              ))}
            </Select>
          </div>

          <Row gutter={12}>
            <Col span={12}>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
                Size: {textStyle.fontSize}px
              </label>
              <Slider
                min={8}
                max={200}
                value={textStyle.fontSize}
                onChange={(value) => onTextStyleChange({ fontSize: value })}
              />
            </Col>
            <Col span={12}>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
                Weight
              </label>
              <Select
                value={textStyle.fontWeight}
                onChange={(value) => onTextStyleChange({ fontWeight: value })}
                style={{ width: '100%' }}
              >
                <Select.Option value="normal">Normal</Select.Option>
                <Select.Option value="bold">Bold</Select.Option>
                <Select.Option value="100">Thin</Select.Option>
                <Select.Option value="300">Light</Select.Option>
                <Select.Option value="500">Medium</Select.Option>
                <Select.Option value="600">Semi Bold</Select.Option>
                <Select.Option value="700">Bold</Select.Option>
                <Select.Option value="900">Black</Select.Option>
              </Select>
            </Col>
          </Row>
        </Space>
      </div>

      {/* Text Style Controls */}
      <div className="control-section">
        <h3>Text Style</h3>
        
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Style Options
            </label>
            <Space wrap>
              <Button
                type={textStyle.fontWeight === 'bold' ? 'primary' : 'default'}
                icon={<BoldOutlined />}
                onClick={() => onTextStyleChange({ 
                  fontWeight: textStyle.fontWeight === 'bold' ? 'normal' : 'bold' 
                })}
              >
                Bold
              </Button>
              <Button
                type={textStyle.fontStyle === 'italic' ? 'primary' : 'default'}
                icon={<ItalicOutlined />}
                onClick={() => onTextStyleChange({ 
                  fontStyle: textStyle.fontStyle === 'italic' ? 'normal' : 'italic' 
                })}
              >
                Italic
              </Button>
              <Button
                type={textStyle.underline ? 'primary' : 'default'}
                icon={<UnderlineOutlined />}
                onClick={() => onTextStyleChange({ underline: !textStyle.underline })}
              >
                Underline
              </Button>
            </Space>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Text Alignment
            </label>
            <Space.Compact style={{ width: '100%' }}>
              <Button
                type={textStyle.textAlign === 'left' ? 'primary' : 'default'}
                style={{ width: '33.33%' }}
                icon={<AlignLeftOutlined />}
                onClick={() => handleAlignmentChange('left')}
              />
              <Button
                type={textStyle.textAlign === 'center' ? 'primary' : 'default'}
                style={{ width: '33.33%' }}
                icon={<AlignCenterOutlined />}
                onClick={() => handleAlignmentChange('center')}
              />
              <Button
                type={textStyle.textAlign === 'right' ? 'primary' : 'default'}
                style={{ width: '33.33%' }}
                icon={<AlignRightOutlined />}
                onClick={() => handleAlignmentChange('right')}
              />
            </Space.Compact>
          </div>
        </Space>
      </div>

      {/* Colors */}
      <div className="control-section">
        <h3>
          <BgColorsOutlined />
          Colors & Stroke
        </h3>
        
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Text Color
            </label>
            <div className="color-input-group">
              <ColorPicker
                value={textStyle.fill}
                onChange={(color) => onTextStyleChange({ fill: color.toHexString() })}
                showText
                size="large"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Stroke Color & Width
            </label>
            <Row gutter={8} align="middle">
              <Col span={12}>
                <ColorPicker
                  value={textStyle.stroke || '#000000'}
                  onChange={(color) => onTextStyleChange({ stroke: color.toHexString() })}
                  showText
                />
              </Col>
              <Col span={12}>
                <div>
                  <Slider
                    min={0}
                    max={10}
                    value={textStyle.strokeWidth}
                    onChange={(value) => onTextStyleChange({ strokeWidth: value })}
                    tooltip={{ formatter: (value) => `${value}px` }}
                  />
                  <div style={{ textAlign: 'center', fontSize: 12, color: '#666' }}>
                    {textStyle.strokeWidth}px
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Space>
      </div>

      {/* Shadow */}
      <div className="control-section">
        <h3>
          <ThunderboltOutlined />
          Shadow Effects
        </h3>
        
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div className="shadow-controls">
            <div className="shadow-control-item">
              <label>X Offset: {textStyle.shadow.offsetX}px</label>
              <Slider
                min={-20}
                max={20}
                value={textStyle.shadow.offsetX}
                onChange={(value) => onTextStyleChange({
                  shadow: { ...textStyle.shadow, offsetX: value }
                })}
              />
            </div>
            <div className="shadow-control-item">
              <label>Y Offset: {textStyle.shadow.offsetY}px</label>
              <Slider
                min={-20}
                max={20}
                value={textStyle.shadow.offsetY}
                onChange={(value) => onTextStyleChange({
                  shadow: { ...textStyle.shadow, offsetY: value }
                })}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Blur: {textStyle.shadow.blur}px
            </label>
            <Slider
              min={0}
              max={20}
              value={textStyle.shadow.blur}
              onChange={(value) => onTextStyleChange({
                shadow: { ...textStyle.shadow, blur: value }
              })}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Shadow Color
            </label>
            <ColorPicker
              value={textStyle.shadow.color.replace(/rgba?\([^)]*\)/, '') || '#000000'}
              onChange={(color) => onTextStyleChange({
                shadow: { ...textStyle.shadow, color: color.toHexString() }
              })}
              showText
            />
          </div>
        </Space>
      </div>

      {/* Export */}
      <div className="control-section">
        <h3>
          <DownloadOutlined />
          Export Image
        </h3>
        
        <Space direction="vertical" style={{ width: '100%' }} size="small">
          <Button
            type="default"
            size="large"
            block
            onClick={() => onExport('png')}
          >
            Export as PNG
          </Button>
          <Button
            type="default"
            size="large"
            block
            onClick={() => onExport('jpg')}
          >
            Export as JPG
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default Toolbar;