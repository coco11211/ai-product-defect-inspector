"""
Defect Detection Model
Implements AI-based defect detection using deep learning
"""

import torch
import torch.nn as nn
import torchvision.transforms as transforms
import numpy as np
from typing import Dict, List, Any
import logging
from pathlib import Path
import cv2

logger = logging.getLogger(__name__)

class DefectCNN(nn.Module):
    """
    Convolutional Neural Network for defect detection
    """
    def __init__(self, num_classes=6):
        super(DefectCNN, self).__init__()

        # Convolutional layers
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.conv3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)
        self.conv4 = nn.Conv2d(128, 256, kernel_size=3, padding=1)

        # Pooling
        self.pool = nn.MaxPool2d(2, 2)

        # Batch normalization
        self.bn1 = nn.BatchNorm2d(32)
        self.bn2 = nn.BatchNorm2d(64)
        self.bn3 = nn.BatchNorm2d(128)
        self.bn4 = nn.BatchNorm2d(256)

        # Fully connected layers
        self.fc1 = nn.Linear(256 * 14 * 14, 512)
        self.fc2 = nn.Linear(512, 256)
        self.fc3 = nn.Linear(256, num_classes)

        # Dropout
        self.dropout = nn.Dropout(0.5)

        # Activation
        self.relu = nn.ReLU()

    def forward(self, x):
        # Convolutional blocks
        x = self.pool(self.relu(self.bn1(self.conv1(x))))
        x = self.pool(self.relu(self.bn2(self.conv2(x))))
        x = self.pool(self.relu(self.bn3(self.conv3(x))))
        x = self.pool(self.relu(self.bn4(self.conv4(x))))

        # Flatten
        x = x.view(-1, 256 * 14 * 14)

        # Fully connected layers
        x = self.relu(self.fc1(x))
        x = self.dropout(x)
        x = self.relu(self.fc2(x))
        x = self.dropout(x)
        x = self.fc3(x)

        return x

class DefectDetector:
    """
    Main defect detector class
    Handles model loading, inference, and result processing
    """

    def __init__(self):
        self.model = None
        self.device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
        self.is_loaded = False
        self.model_name = "DefectCNN-v1"
        self.model_version = "1.0.0"
        self.confidence_threshold = 0.6

        # Defect classes
        self.defect_classes = [
            "No Defect",
            "Scratch",
            "Dent",
            "Discoloration",
            "Crack",
            "Missing Part"
        ]

        # Image preprocessing
        self.transform = transforms.Compose([
            transforms.ToPILImage(),
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406],
                               std=[0.229, 0.224, 0.225])
        ])

        logger.info(f"DefectDetector initialized on device: {self.device}")

    async def load_model(self):
        """Load the defect detection model"""
        try:
            # Initialize model
            self.model = DefectCNN(num_classes=len(self.defect_classes))

            # Try to load pre-trained weights if available
            weights_path = Path(__file__).parent.parent / 'models' / 'weights' / 'defect_model.pth'

            if weights_path.exists():
                logger.info(f"Loading model weights from {weights_path}")
                self.model.load_state_dict(torch.load(weights_path, map_location=self.device))
                logger.info("Pre-trained weights loaded successfully")
            else:
                logger.warning("No pre-trained weights found, using random initialization")
                logger.info("For production use, train the model and save weights to models/weights/defect_model.pth")

            self.model.to(self.device)
            self.model.eval()
            self.is_loaded = True

            logger.info("Model loaded and ready for inference")

        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            raise

    async def detect_defects(self, image: np.ndarray) -> Dict[str, Any]:
        """
        Detect defects in an image

        Args:
            image: Input image as numpy array (BGR format)

        Returns:
            Dictionary containing detection results
        """
        if not self.is_loaded:
            raise RuntimeError("Model not loaded")

        try:
            # Convert BGR to RGB
            image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

            # Preprocess image
            input_tensor = self.transform(image_rgb)
            input_batch = input_tensor.unsqueeze(0).to(self.device)

            # Run inference
            with torch.no_grad():
                outputs = self.model(input_batch)
                probabilities = torch.nn.functional.softmax(outputs, dim=1)
                confidence, predicted_class = torch.max(probabilities, 1)

            # Get results
            predicted_label = self.defect_classes[predicted_class.item()]
            confidence_score = confidence.item()

            # Get all class probabilities
            all_probabilities = {
                self.defect_classes[i]: float(probabilities[0][i])
                for i in range(len(self.defect_classes))
            }

            # Detect multiple defects (those above threshold)
            detected_defects = []
            for i, prob in enumerate(probabilities[0]):
                if prob > self.confidence_threshold and i > 0:  # Skip "No Defect" class
                    detected_defects.append({
                        'type': self.defect_classes[i],
                        'confidence': float(prob),
                        'severity': self._calculate_severity(float(prob))
                    })

            # Sort by confidence
            detected_defects.sort(key=lambda x: x['confidence'], reverse=True)

            # Perform edge detection for visualization
            edges = self._detect_edges(image)

            # Calculate overall quality score
            quality_score = self._calculate_quality_score(all_probabilities)

            return {
                'primary_defect': predicted_label,
                'primary_confidence': confidence_score,
                'defects': detected_defects,
                'all_probabilities': all_probabilities,
                'quality_score': quality_score,
                'has_defects': len(detected_defects) > 0,
                'defect_count': len(detected_defects),
                'analysis_status': 'complete'
            }

        except Exception as e:
            logger.error(f"Error during defect detection: {e}")
            raise

    def _detect_edges(self, image: np.ndarray) -> Dict[str, Any]:
        """Detect edges in the image for defect localization"""
        try:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            edges = cv2.Canny(gray, 50, 150)

            # Find contours
            contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

            # Get significant contours
            significant_contours = []
            for contour in contours:
                area = cv2.contourArea(contour)
                if area > 100:  # Minimum area threshold
                    x, y, w, h = cv2.boundingRect(contour)
                    significant_contours.append({
                        'x': int(x),
                        'y': int(y),
                        'width': int(w),
                        'height': int(h),
                        'area': float(area)
                    })

            return {
                'contour_count': len(significant_contours),
                'regions': significant_contours[:10]  # Return top 10
            }

        except Exception as e:
            logger.error(f"Error in edge detection: {e}")
            return {'contour_count': 0, 'regions': []}

    def _calculate_severity(self, confidence: float) -> str:
        """Calculate defect severity based on confidence"""
        if confidence >= 0.9:
            return "Critical"
        elif confidence >= 0.75:
            return "High"
        elif confidence >= 0.6:
            return "Medium"
        else:
            return "Low"

    def _calculate_quality_score(self, probabilities: Dict[str, float]) -> float:
        """
        Calculate overall quality score (0-100)
        Higher score = better quality
        """
        # "No Defect" probability contributes positively
        no_defect_prob = probabilities.get("No Defect", 0.0)

        # Sum of defect probabilities contributes negatively
        defect_sum = sum(prob for label, prob in probabilities.items()
                        if label != "No Defect")

        # Calculate score
        score = (no_defect_prob * 100) - (defect_sum * 50)

        # Clamp to 0-100 range
        return max(0.0, min(100.0, score))
