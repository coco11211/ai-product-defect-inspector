"""
Image Processing Utilities
Handles image loading, preprocessing, and augmentation
"""

import cv2
import numpy as np
from PIL import Image
import io
import logging
from typing import Tuple

logger = logging.getLogger(__name__)

class ImageProcessor:
    """
    Image processing class for preparing images for defect detection
    """

    def __init__(self, max_size: int = 2048):
        self.max_size = max_size
        logger.info(f"ImageProcessor initialized with max_size={max_size}")

    async def process_image(self, image_data: bytes) -> np.ndarray:
        """
        Process image data for defect detection

        Args:
            image_data: Raw image bytes

        Returns:
            Processed image as numpy array
        """
        try:
            # Convert bytes to numpy array
            nparr = np.frombuffer(image_data, np.uint8)

            # Decode image
            image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

            if image is None:
                raise ValueError("Failed to decode image")

            # Resize if too large
            image = self._resize_if_needed(image)

            # Enhance image quality
            image = self._enhance_image(image)

            logger.debug(f"Image processed: shape={image.shape}")

            return image

        except Exception as e:
            logger.error(f"Error processing image: {e}")
            raise

    def _resize_if_needed(self, image: np.ndarray) -> np.ndarray:
        """Resize image if it exceeds maximum size"""
        height, width = image.shape[:2]

        if max(height, width) > self.max_size:
            # Calculate scaling factor
            scale = self.max_size / max(height, width)
            new_width = int(width * scale)
            new_height = int(height * scale)

            # Resize
            image = cv2.resize(image, (new_width, new_height),
                             interpolation=cv2.INTER_AREA)

            logger.debug(f"Image resized from ({width}, {height}) to ({new_width}, {new_height})")

        return image

    def _enhance_image(self, image: np.ndarray) -> np.ndarray:
        """
        Enhance image quality for better defect detection
        """
        # Convert to LAB color space
        lab = cv2.cvtColor(image, cv2.COLOR_BGR2LAB)

        # Split channels
        l, a, b = cv2.split(lab)

        # Apply CLAHE (Contrast Limited Adaptive Histogram Equalization) to L channel
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        l = clahe.apply(l)

        # Merge channels
        enhanced_lab = cv2.merge([l, a, b])

        # Convert back to BGR
        enhanced = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

        # Denoise
        enhanced = cv2.fastNlMeansDenoisingColored(enhanced, None, 10, 10, 7, 21)

        return enhanced

    def normalize_image(self, image: np.ndarray) -> np.ndarray:
        """Normalize image to [0, 1] range"""
        return image.astype(np.float32) / 255.0

    def save_image(self, image: np.ndarray, path: str):
        """Save image to file"""
        try:
            cv2.imwrite(path, image)
            logger.info(f"Image saved to {path}")
        except Exception as e:
            logger.error(f"Error saving image: {e}")
            raise
