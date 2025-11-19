# AI Product Defect Inspector - User Guide

Welcome to AI Product Defect Inspector! This guide will help you get started with using the application for detecting and analyzing product defects.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Interface Overview](#interface-overview)
3. [Analyzing Images](#analyzing-images)
4. [Understanding Results](#understanding-results)
5. [Dashboard](#dashboard)
6. [Settings](#settings)
7. [Exporting Reports](#exporting-reports)
8. [Tips & Best Practices](#tips--best-practices)
9. [Troubleshooting](#troubleshooting)

## Getting Started

### System Requirements

- **Operating System**: Windows 11 (64-bit)
- **RAM**: 8GB minimum (16GB recommended)
- **Storage**: 2GB free disk space
- **Display**: 1024x768 minimum resolution
- **Graphics**: DirectX 12 compatible graphics card

### Installation

1. Download `AI-Product-Defect-Inspector-Setup.exe`
2. Double-click the installer
3. Follow the installation wizard
4. Launch from Start Menu or Desktop shortcut

### First Launch

When you first launch the application:
1. The AI backend will initialize (may take 10-15 seconds)
2. Watch for the "AI Ready" status indicator in the top right
3. Once ready, you can start analyzing images

## Interface Overview

### Header Bar
- **App Title**: Shows application name and version
- **Status Indicator**: Shows AI backend status
  - 🟢 Green: AI Ready
  - 🟡 Yellow: AI Loading
  - 🔴 Red: AI Offline

### Sidebar Navigation
- **🔍 Analyze**: Upload and analyze images
- **📊 Results**: View analysis results
- **📈 Dashboard**: Statistics and trends
- **⚙️ Settings**: Configure application

### Status Bar (Bottom)
- Shows selected images count
- Total analyzed images
- Current processing status

## Analyzing Images

### Step 1: Select Images

**Method 1: Drag & Drop**
1. Go to the "Analyze" tab
2. Drag image files into the upload area
3. Drop to add them to the queue

**Method 2: File Browser**
1. Click "Select Images" button
2. Browse to your images folder
3. Select one or multiple images
4. Click "Open"

**Supported Formats**: JPG, JPEG, PNG, BMP, GIF

### Step 2: Review Selected Images

- View thumbnails of selected images
- Check file names and sizes
- Remove unwanted images by clicking the "×" button

### Step 3: Run Analysis

1. Click the "Analyze X Images" button
2. Wait for processing to complete
3. Results will appear automatically

**Processing Time**: ~2-5 seconds per image

## Understanding Results

### Results List View

Each result card shows:
- **Thumbnail**: Preview of analyzed image
- **Quality Score**: Overall quality rating (0-100%)
  - 80-100%: Excellent
  - 60-80%: Good
  - 40-60%: Fair
  - 0-40%: Poor
- **Defects Found**: Number of detected defects
- **Defect Tags**: Types of defects detected

### Detailed Analysis View

Click on any result to see:

**1. Overall Assessment**
- Visual quality meter
- Percentage score

**2. Detected Defects** (if any)
- **Defect Type**: Category of defect
- **Severity Level**:
  - 🔴 Critical: 90%+ confidence
  - 🟠 High: 75-90% confidence
  - 🟡 Medium: 60-75% confidence
  - 🟢 Low: Below 60% confidence
- **Confidence**: AI certainty level

**3. All Probabilities**
- Breakdown of all classification probabilities
- Helps understand alternative possibilities

### Defect Types

The AI can detect six categories:

1. **No Defect**: Product in good condition
2. **Scratch**: Surface scratches or abrasions
3. **Dent**: Physical deformations or dents
4. **Discoloration**: Color inconsistencies or stains
5. **Crack**: Cracks or fractures
6. **Missing Part**: Missing components or pieces

## Dashboard

Access comprehensive analytics:

### Statistics Cards
- **Images Analyzed**: Total count
- **Total Defects**: Sum of all defects
- **Average Quality**: Mean quality score
- **Defect Rate**: Percentage with defects

### Charts

**Defect Type Distribution**
- Bar chart showing frequency of each defect type
- Helps identify common issues

**Quality Score Distribution**
- Pie chart of quality categories
- Visual breakdown of product quality

## Settings

### Detection Settings

**Confidence Threshold** (0.0 - 1.0)
- Controls sensitivity of defect detection
- Lower value: More sensitive (may find false positives)
- Higher value: Less sensitive (may miss defects)
- **Recommended**: 0.6 (default)

### Application Settings

**Auto-save Results**
- Automatically save analysis history
- Enable for convenience

**Theme**
- Light theme (default)
- Dark theme (coming soon)

### Saving Settings

Click "Save Settings" to apply changes. Settings persist across sessions.

## Exporting Reports

### Export Options

1. **PDF Report** (coming soon)
   - Professional formatted report
   - Includes images and analysis
   - Ideal for documentation

2. **CSV Data**
   - Spreadsheet format
   - Raw analysis data
   - Good for further analysis

### How to Export

1. Go to "Results" tab
2. Select export format from dropdown
3. Click "Export Report"
4. Choose save location
5. Click "Save"

## Tips & Best Practices

### Image Quality

**For Best Results:**
- ✅ Use well-lit images
- ✅ Clear focus and sharp images
- ✅ Show full product view
- ✅ Consistent background
- ✅ High resolution (minimum 800x600)

**Avoid:**
- ❌ Blurry or out-of-focus images
- ❌ Poor lighting or shadows
- ❌ Extreme angles
- ❌ Multiple products in one image
- ❌ Very low resolution

### Batch Processing

- Process similar products together
- Group by product type for consistency
- Maximum 50 images per batch
- Larger batches take longer

### Interpreting Confidence Scores

- **90%+**: Very reliable detection
- **75-90%**: Reliable, manual verification recommended
- **60-75%**: Moderate confidence, inspect visually
- **Below 60%**: Low confidence, may be false positive

### When to Adjust Threshold

**Increase threshold (0.7-0.8) if:**
- Too many false positives
- Analyzing high-quality products
- Need strict quality control

**Decrease threshold (0.4-0.5) if:**
- Missing obvious defects
- Analyzing products prone to defects
- Want maximum sensitivity

## Troubleshooting

### Application Won't Start

**Solution:**
1. Check Windows 11 is up to date
2. Restart computer
3. Right-click app → "Run as administrator"
4. Reinstall application

### AI Shows "Offline"

**Solution:**
1. Wait 15-30 seconds for initialization
2. Check Task Manager for Python process
3. Restart application
4. Check port 8000 is not in use

### Analysis Stuck or Slow

**Solution:**
1. Reduce image file sizes
2. Analyze fewer images at once
3. Close other applications
4. Check available RAM

### Poor Detection Results

**Solution:**
1. Improve image quality (lighting, focus)
2. Adjust confidence threshold
3. Use consistent image conditions
4. Ensure model is trained for your product type

### Export Not Working

**Solution:**
1. Check write permissions for save location
2. Ensure sufficient disk space
3. Try different save location
4. Check file isn't already open

### Images Not Loading

**Solution:**
1. Verify file format (JPG, PNG, BMP, GIF)
2. Check image isn't corrupted
3. Try smaller file size (< 10MB)
4. Ensure sufficient RAM available

## Getting Help

### Resources

- **README.md**: Project overview
- **DEVELOPMENT.md**: Technical documentation
- **CHANGELOG.md**: Version history

### Support

For issues or questions:
1. Check this user guide
2. Review troubleshooting section
3. Check GitHub Issues page
4. Contact support team

## Keyboard Shortcuts

- `Ctrl + O`: Open file browser
- `Ctrl + R`: Refresh results
- `Ctrl + S`: Save settings
- `F5`: Reload application
- `Ctrl + Q`: Quit application

## Privacy & Data

- All processing is done **locally** on your computer
- No data is sent to external servers
- Images are not stored after analysis (unless auto-save enabled)
- Your data remains private and secure

---

**Version**: 1.0.0
**Last Updated**: November 2024

Thank you for using AI Product Defect Inspector!
