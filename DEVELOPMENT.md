# Development Guide

## Prerequisites

- **Node.js** 18.x or higher
- **Python** 3.9 or higher
- **Git**
- **Windows 11** (for building Windows installer)

## Initial Setup

### Option 1: Automated Setup (Windows)

```bash
cd build-scripts
setup-dev.bat
```

### Option 2: Manual Setup

1. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

2. **Set up Python backend:**
   ```bash
   cd python-backend
   python -m venv venv
   venv\Scripts\activate  # On Windows
   # source venv/bin/activate  # On macOS/Linux
   pip install -r requirements.txt
   cd ..
   ```

3. **Configure environment (optional):**
   ```bash
   cp .env.example .env
   # Edit .env as needed
   ```

## Development

### Running the Application

```bash
npm run dev
```

This will:
- Start the Python backend on port 8000
- Start the React development server on port 3000
- Launch Electron in development mode with hot reload

### Running Backend Only

```bash
cd python-backend
venv\Scripts\activate
python main.py
```

### Running Frontend Only

```bash
npm run dev:react
```

## Project Structure

```
ai-product-defect-inspector/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.js        # Main entry point
│   │   └── preload.js     # Preload script
│   ├── components/        # React components
│   ├── App.js             # Main React component
│   └── index.js           # React entry point
├── python-backend/
│   ├── main.py            # FastAPI server
│   ├── models/            # AI models
│   │   ├── defect_detector.py
│   │   └── image_processor.py
│   └── utils/             # Utilities
├── public/                # Static assets
├── build/                 # React build output
├── dist/                  # Electron build output
└── assets/                # Application icons
```

## Building for Production

### Windows Installer

```bash
# Option 1: Automated build
cd build-scripts
build-windows.bat

# Option 2: Manual build
npm run build:production
```

The installer will be created at: `dist/AI-Product-Defect-Inspector-Setup.exe`

## AI Model Training

### Preparing Training Data

1. Organize your dataset:
   ```
   dataset/
   ├── train/
   │   ├── no_defect/
   │   ├── scratch/
   │   ├── dent/
   │   ├── discoloration/
   │   ├── crack/
   │   └── missing_part/
   └── test/
       └── (same structure)
   ```

2. Create a training script (example):
   ```python
   # train_model.py
   import torch
   import torch.nn as nn
   from torch.utils.data import DataLoader
   from torchvision import datasets, transforms
   from models.defect_detector import DefectCNN

   # Configure data loaders
   transform = transforms.Compose([
       transforms.Resize((224, 224)),
       transforms.ToTensor(),
       transforms.Normalize(mean=[0.485, 0.456, 0.406],
                          std=[0.229, 0.224, 0.225])
   ])

   train_dataset = datasets.ImageFolder('dataset/train', transform=transform)
   train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)

   # Initialize model
   model = DefectCNN(num_classes=6)
   criterion = nn.CrossEntropyLoss()
   optimizer = torch.optim.Adam(model.parameters(), lr=0.001)

   # Training loop
   num_epochs = 50
   for epoch in range(num_epochs):
       for images, labels in train_loader:
           outputs = model(images)
           loss = criterion(outputs, labels)

           optimizer.zero_grad()
           loss.backward()
           optimizer.step()

       print(f'Epoch [{epoch+1}/{num_epochs}], Loss: {loss.item():.4f}')

   # Save model
   torch.save(model.state_dict(), 'models/weights/defect_model.pth')
   ```

3. Train the model:
   ```bash
   cd python-backend
   venv\Scripts\activate
   python train_model.py
   ```

## Testing

### Manual Testing

1. Start the application in dev mode
2. Load test images from `test-images/` directory
3. Verify defect detection results
4. Check all UI features

### Backend API Testing

```bash
# Health check
curl http://localhost:8000/health

# Analyze image
curl -X POST http://localhost:8000/api/analyze \
  -F "file=@test-image.jpg"
```

## Debugging

### Electron DevTools

- Press `Ctrl+Shift+I` in the app to open DevTools
- Or set `ELECTRON_ENABLE_LOGGING=1` environment variable

### Python Backend Logs

Logs are output to console. Check the Electron terminal for Python output.

### Common Issues

1. **Port 8000 already in use:**
   - Change `PYTHON_PORT` in `.env`
   - Update port in `src/main/main.js`

2. **Python backend won't start:**
   - Verify Python 3.9+ is installed
   - Check virtual environment is activated
   - Install dependencies: `pip install -r requirements.txt`

3. **Build fails:**
   - Clear `node_modules` and reinstall
   - Clear `build` and `dist` directories
   - Verify all dependencies are installed

## Code Style

- **JavaScript/React:** Follow Airbnb style guide
- **Python:** Follow PEP 8
- Use meaningful variable names
- Comment complex logic
- Keep functions small and focused

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## Performance Optimization

### Frontend
- Use React.memo for expensive components
- Implement virtual scrolling for large lists
- Optimize image loading

### Backend
- Batch processing for multiple images
- GPU acceleration for model inference
- Image preprocessing caching

## Deployment

### Auto-updates

Configure in `package.json`:
```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "your-repo"
    }
  }
}
```

### Code Signing (Optional)

For production releases, sign your Windows installer:

1. Obtain a code signing certificate
2. Configure in `package.json`:
   ```json
   {
     "build": {
       "win": {
         "certificateFile": "path/to/cert.pfx",
         "certificatePassword": "password"
       }
     }
   }
   ```

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev/)
- [PyTorch Documentation](https://pytorch.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
