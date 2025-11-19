# AI Product Defect Inspector

A production-ready Windows 11 desktop application that uses artificial intelligence to automatically detect and classify defects in product images.

## Features

- 🤖 **AI-Powered Detection**: Advanced deep learning models for defect detection
- 🖼️ **Image Analysis**: Support for multiple image formats (JPG, PNG, BMP)
- 📊 **Visual Reports**: Detailed defect analysis with confidence scores
- 💾 **Batch Processing**: Analyze multiple products simultaneously
- 📈 **Statistics Dashboard**: Track defect trends over time
- 🎨 **Modern UI**: Windows 11 optimized interface
- 🔄 **Auto-Updates**: Automatic application updates
- 📝 **Export Reports**: Generate PDF and CSV reports

## System Requirements

- Windows 11 (64-bit)
- 8GB RAM minimum (16GB recommended)
- 2GB free disk space
- Graphics card with DirectX 12 support

## Installation

1. Download the latest installer from the releases page
2. Run `AI-Product-Defect-Inspector-Setup.exe`
3. Follow the installation wizard
4. Launch the application from the Start Menu or Desktop shortcut

## Quick Start

1. **Load Images**: Drag and drop product images or click "Select Images"
2. **Configure Settings**: Adjust detection sensitivity if needed
3. **Run Analysis**: Click "Analyze" to start defect detection
4. **Review Results**: Examine detected defects with confidence scores
5. **Export Report**: Save results as PDF or CSV

## Development

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Git

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd ai-product-defect-inspector

# Install Node dependencies
npm install

# Set up Python backend
cd python-backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

### Running in Development

```bash
# Start the application in development mode
npm run dev
```

### Building for Production

```bash
# Build the Windows installer
npm run build:production
```

The installer will be created in the `dist/` directory.

## Architecture

- **Frontend**: Electron + React (Modern, responsive UI)
- **Backend**: Python with FastAPI (AI/ML processing)
- **AI Model**: PyTorch-based CNN for defect detection
- **Communication**: REST API over localhost

## Configuration

Settings can be configured in the application's Settings panel:

- Detection sensitivity threshold
- Maximum image size
- Batch processing limits
- Auto-save preferences
- Report templates

## Troubleshooting

### Application won't start
- Ensure Windows 11 is up to date
- Check that port 8000 is not in use
- Run as administrator if permission issues occur

### Detection not working
- Verify images are in supported formats
- Check that AI model files are present
- Review logs in `%APPDATA%/ai-product-defect-inspector/logs`

## License

MIT License - See LICENSE file for details

## Support

For issues and feature requests, please visit our GitHub Issues page.

## Version History

### 1.0.0 (Initial Release)
- AI-powered defect detection
- Batch image processing
- PDF/CSV export
- Windows 11 optimized UI
- Auto-update support
