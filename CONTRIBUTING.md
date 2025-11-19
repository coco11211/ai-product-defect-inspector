# Contributing to AI Product Defect Inspector

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check existing issues to avoid duplicates
2. Verify the bug in the latest version
3. Gather relevant information

Create a detailed bug report including:
- **Description**: Clear description of the issue
- **Steps to Reproduce**: Numbered steps
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Environment**: OS, app version, etc.
- **Screenshots**: If applicable
- **Logs**: Error messages or logs

### Suggesting Features

Feature requests should include:
- **Use Case**: Why this feature is needed
- **Description**: Detailed explanation
- **Mockups**: Visual examples (if applicable)
- **Alternatives**: Other solutions considered

### Pull Requests

#### Before Submitting

1. **Discuss First**: For major changes, open an issue first
2. **Check Existing PRs**: Avoid duplicates
3. **Follow Style**: Match existing code style
4. **Test**: Ensure changes work correctly

#### Pull Request Process

1. **Fork the Repository**
   ```bash
   git clone https://github.com/your-username/ai-product-defect-inspector.git
   cd ai-product-defect-inspector
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/issue-number
   ```

3. **Make Changes**
   - Write clean, documented code
   - Follow coding standards
   - Add tests if applicable

4. **Test Thoroughly**
   ```bash
   npm run dev  # Test in development
   npm run build:production  # Test build
   ```

5. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   # or
   git commit -m "fix: resolve issue #123"
   ```

   **Commit Message Format:**
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes
   - `refactor:` Code refactoring
   - `test:` Test additions/changes
   - `chore:` Build/config changes

6. **Push to Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create Pull Request**
   - Go to GitHub
   - Click "New Pull Request"
   - Fill in the PR template
   - Link related issues

#### PR Checklist

- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Tested on Windows 11
- [ ] Screenshots included (for UI changes)

## Development Guidelines

### Code Style

#### JavaScript/React
- Use ES6+ features
- Prefer functional components
- Use hooks appropriately
- Keep components small and focused
- Use meaningful names

**Example:**
```javascript
// Good
const DefectList = ({ defects }) => {
  const filteredDefects = defects.filter(d => d.severity === 'high');
  return <div>{filteredDefects.map(renderDefect)}</div>;
};

// Bad
const dl = ({ d }) => {
  const fd = d.filter(x => x.s === 'high');
  return <div>{fd.map(r)}</div>;
};
```

#### Python
- Follow PEP 8
- Use type hints
- Write docstrings
- Keep functions small

**Example:**
```python
# Good
def detect_defects(image: np.ndarray) -> Dict[str, Any]:
    """
    Detect defects in an image.

    Args:
        image: Input image as numpy array

    Returns:
        Dictionary containing detection results
    """
    # Implementation
    pass

# Bad
def dd(i):
    # No docstring, no types
    pass
```

### Project Structure

```
src/
├── components/     # Reusable React components
├── utils/          # Utility functions
├── hooks/          # Custom React hooks
└── styles/         # Shared styles

python-backend/
├── models/         # AI models
├── utils/          # Utility functions
└── api/            # API endpoints
```

### Testing

Currently manual testing is required. Future contributions should include:
- Unit tests for components
- Integration tests for API
- E2E tests for critical flows

### Documentation

Update documentation when:
- Adding new features
- Changing APIs
- Modifying configuration
- Updating dependencies

Files to update:
- `README.md`: Overview and quick start
- `DEVELOPMENT.md`: Technical details
- `USER_GUIDE.md`: User-facing features
- `CHANGELOG.md`: Version history

## Areas for Contribution

### High Priority

1. **AI Model Improvements**
   - Better defect detection accuracy
   - Additional defect categories
   - Transfer learning implementation

2. **Features**
   - PDF report generation
   - Dark theme
   - Real-time camera support
   - Database integration

3. **Performance**
   - Optimize image processing
   - Faster inference
   - Memory optimization

### Medium Priority

1. **UI/UX**
   - Accessibility improvements
   - Keyboard shortcuts
   - Responsive design

2. **Testing**
   - Unit test suite
   - Integration tests
   - CI/CD pipeline

3. **Documentation**
   - Video tutorials
   - API documentation
   - Architecture diagrams

### Good First Issues

- Fix typos in documentation
- Improve error messages
- Add input validation
- Create sample images
- Write user guide sections

## Getting Help

- Read existing documentation
- Check closed issues and PRs
- Ask questions in issues
- Join community discussions

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in relevant documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AI Product Defect Inspector!
