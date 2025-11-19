"""
AI Product Defect Inspector - Python Backend
FastAPI server for AI-powered defect detection
"""

import uvicorn
import logging
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List
import os
from pathlib import Path

from models.defect_detector import DefectDetector
from models.image_processor import ImageProcessor
from utils.logger import setup_logger

# Setup logging
logger = setup_logger()

# Initialize FastAPI app
app = FastAPI(
    title="AI Product Defect Inspector API",
    description="Backend API for defect detection",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI models
detector = DefectDetector()
image_processor = ImageProcessor()

@app.on_event("startup")
async def startup_event():
    """Initialize models on startup"""
    logger.info("Starting AI Product Defect Inspector Backend")
    try:
        await detector.load_model()
        logger.info("AI models loaded successfully")
    except Exception as e:
        logger.error(f"Failed to load models: {e}")

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    logger.info("Shutting down backend")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "service": "AI Product Defect Inspector",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "model_loaded": detector.is_loaded,
        "ready": detector.is_loaded
    }

@app.post("/api/analyze")
async def analyze_image(file: UploadFile = File(...)):
    """
    Analyze a single image for defects

    Args:
        file: Image file to analyze

    Returns:
        Analysis results with detected defects
    """
    try:
        # Validate file type
        if not file.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")

        logger.info(f"Analyzing image: {file.filename}")

        # Read and process image
        image_data = await file.read()
        processed_image = await image_processor.process_image(image_data)

        # Run defect detection
        results = await detector.detect_defects(processed_image)

        # Add metadata
        results['filename'] = file.filename
        results['image_size'] = processed_image.shape

        logger.info(f"Analysis complete: {len(results.get('defects', []))} defects found")

        return JSONResponse(content=results)

    except Exception as e:
        logger.error(f"Error analyzing image: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/analyze-batch")
async def analyze_batch(files: List[UploadFile] = File(...)):
    """
    Analyze multiple images in batch

    Args:
        files: List of image files to analyze

    Returns:
        List of analysis results
    """
    try:
        if len(files) > 50:
            raise HTTPException(
                status_code=400,
                detail="Maximum 50 images per batch"
            )

        logger.info(f"Batch analysis started: {len(files)} images")

        results = []
        for file in files:
            try:
                # Read and process image
                image_data = await file.read()
                processed_image = await image_processor.process_image(image_data)

                # Run defect detection
                analysis = await detector.detect_defects(processed_image)
                analysis['filename'] = file.filename
                analysis['status'] = 'success'

                results.append(analysis)

            except Exception as e:
                logger.error(f"Error processing {file.filename}: {e}")
                results.append({
                    'filename': file.filename,
                    'status': 'error',
                    'error': str(e)
                })

        logger.info(f"Batch analysis complete: {len(results)} results")

        return JSONResponse(content={'results': results, 'total': len(results)})

    except Exception as e:
        logger.error(f"Error in batch analysis: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/model-info")
async def get_model_info():
    """Get information about the loaded model"""
    return {
        "model_name": detector.model_name,
        "model_version": detector.model_version,
        "loaded": detector.is_loaded,
        "supported_defects": detector.defect_classes,
        "confidence_threshold": detector.confidence_threshold
    }

@app.post("/api/update-settings")
async def update_settings(settings: dict):
    """Update detection settings"""
    try:
        if 'confidence_threshold' in settings:
            threshold = float(settings['confidence_threshold'])
            if 0.0 <= threshold <= 1.0:
                detector.confidence_threshold = threshold
                logger.info(f"Updated confidence threshold to {threshold}")
            else:
                raise ValueError("Threshold must be between 0.0 and 1.0")

        return {"status": "success", "settings": settings}

    except Exception as e:
        logger.error(f"Error updating settings: {e}")
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    # Run the server
    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        log_level="info",
        reload=False
    )
