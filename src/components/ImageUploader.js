import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import './ImageUploader.css';

function ImageUploader({ onImagesSelected, selectedImages }) {
  const onDrop = useCallback(acceptedFiles => {
    const imageFiles = acceptedFiles.map(file => ({
      file,
      name: file.name,
      size: file.size,
      preview: URL.createObjectURL(file)
    }));

    onImagesSelected([...selectedImages, ...imageFiles]);
  }, [onImagesSelected, selectedImages]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.bmp', '.gif']
    },
    multiple: true
  });

  const handleSelectClick = async () => {
    const filePaths = await window.electron.selectImages();

    if (filePaths && filePaths.length > 0) {
      const images = await Promise.all(
        filePaths.map(async (path) => {
          const response = await fetch(`file://${path}`);
          const blob = await response.blob();
          return {
            file: new File([blob], path.split(/[/\\]/).pop(), { type: blob.type }),
            name: path.split(/[/\\]/).pop(),
            size: blob.size,
            preview: URL.createObjectURL(blob),
            path: path
          };
        })
      );

      onImagesSelected([...selectedImages, ...images]);
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    onImagesSelected(newImages);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="image-uploader">
      <div className="card">
        <div className="card-header">Select Images to Analyze</div>
        <div className="card-body">
          <div
            {...getRootProps()}
            className={`dropzone ${isDragActive ? 'active' : ''}`}
          >
            <input {...getInputProps()} />
            <div className="dropzone-content">
              <div className="dropzone-icon">📁</div>
              <h3>Drag & drop images here</h3>
              <p>or</p>
              <button className="btn btn-primary" onClick={(e) => {
                e.stopPropagation();
                handleSelectClick();
              }}>
                Select Images
              </button>
              <p className="dropzone-hint">Supported: JPG, PNG, BMP, GIF</p>
            </div>
          </div>
        </div>
      </div>

      {selectedImages.length > 0 && (
        <div className="card">
          <div className="card-header">
            Selected Images ({selectedImages.length})
          </div>
          <div className="card-body">
            <div className="image-grid">
              {selectedImages.map((image, index) => (
                <div key={index} className="image-card">
                  <div className="image-preview">
                    <img src={image.preview} alt={image.name} />
                  </div>
                  <div className="image-info">
                    <div className="image-name" title={image.name}>
                      {image.name}
                    </div>
                    <div className="image-size">
                      {formatFileSize(image.size)}
                    </div>
                  </div>
                  <button
                    className="image-remove"
                    onClick={() => handleRemoveImage(index)}
                    title="Remove image"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageUploader;
