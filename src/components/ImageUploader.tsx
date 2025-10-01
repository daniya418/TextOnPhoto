import React from 'react';
import { Upload, Button, Image } from 'antd';
import { PictureOutlined, DeleteOutlined, InboxOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';

const { Dragger } = Upload;

interface ImageUploaderProps {
  onImageSelect: (imageUrl: string, file: File) => void;
  selectedImage?: string;
  onClearImage: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageSelect,
  selectedImage,
  onClearImage,
}) => {
  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    accept: 'image/*',
    showUploadList: false,
    beforeUpload: (file) => {
      const isImage = file.type.startsWith('image/');
      if (!isImage) {
        console.error('You can only upload image files!');
        return false;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onImageSelect(imageUrl, file);
      };
      reader.readAsDataURL(file);
      
      return false; // Prevent default upload
    },
  };

  return (
    <div className="control-section">
      <h3>
        <PictureOutlined />
        Background Image
      </h3>
      
      {selectedImage ? (
        <div style={{ position: 'relative' }}>
          <Image
            src={selectedImage}
            alt="Selected background"
            style={{ 
              width: '100%', 
              height: 120, 
              objectFit: 'cover',
              borderRadius: 8,
              marginBottom: 12
            }}
            preview={false}
          />
          <Button
            type="primary"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={onClearImage}
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            Remove
          </Button>
        </div>
      ) : (
        <Dragger {...uploadProps} style={{ marginBottom: 0 }}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined style={{ fontSize: 48, color: '#1677ff' }} />
          </p>
          <p className="ant-upload-text">
            Click or drag image to upload
          </p>
          <p className="ant-upload-hint">
            Supports JPG, PNG, GIF up to 10MB
          </p>
        </Dragger>
      )}
    </div>
  );
};

export default ImageUploader;