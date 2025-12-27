# Contributing to UrbanIQ

Thank you for your interest in contributing to UrbanIQ! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues
- Use the GitHub issue tracker to report bugs
- Provide detailed information about the issue
- Include steps to reproduce the problem
- Add screenshots if applicable

### Suggesting Features
- Open an issue with the "feature request" label
- Describe the feature and its benefits
- Explain how it fits with the project's goals

### Code Contributions

#### Getting Started
1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature/fix
4. Make your changes
5. Test your changes thoroughly
6. Submit a pull request

#### Development Setup
```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/UrbanIQ.git
cd UrbanIQ

# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install

# Set up environment
cp backend/.env.example backend/.env
# Add your API keys to backend/.env

# Start development servers
npm run dev
```

## 📝 Code Style Guidelines

### JavaScript/React
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Implement proper error handling
- Write meaningful variable and function names

### File Structure
```
frontend/src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── config/        # Configuration files
├── styles/        # Global styles
└── utils/         # Utility functions

backend/
├── services/      # Business logic services
├── utils/         # Utility functions
├── logs/          # Log files (gitignored)
└── server.js      # Main server file
```

### Commit Messages
Use conventional commit format:
```
type(scope): description

Examples:
feat(chat): add voice message support
fix(maps): resolve location accuracy issue
docs(readme): update installation instructions
```

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test
```

### Backend Testing
```bash
cd backend
npm test
```

### Manual Testing
- Test all features in both Delhi and Tamil Nadu contexts
- Verify cultural sensitivity in AI responses
- Check real-time data functionality
- Test responsive design on different devices

## 🌍 Cultural Sensitivity

When contributing cultural content:
- Ensure accuracy of local information
- Respect cultural nuances and traditions
- Avoid stereotypes or generalizations
- Consult with local experts when possible
- Test with native speakers

## 📚 Documentation

- Update README.md for significant changes
- Add inline code comments for complex logic
- Update API documentation for new endpoints
- Include examples in documentation

## 🔍 Code Review Process

1. All contributions require code review
2. Maintain backward compatibility
3. Ensure proper error handling
4. Verify cultural accuracy
5. Test on multiple devices/browsers

## 🏷️ Pull Request Guidelines

### Before Submitting
- [ ] Code follows style guidelines
- [ ] Tests pass locally
- [ ] Documentation is updated
- [ ] Cultural content is accurate
- [ ] No sensitive data in commits

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Cultural content update

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] Verified cultural accuracy

## Screenshots (if applicable)
Add screenshots for UI changes
```

## 🎯 Areas for Contribution

### High Priority
- Additional city support (Mumbai, Bangalore)
- Mobile responsiveness improvements
- Performance optimizations
- Accessibility enhancements

### Medium Priority
- UI/UX improvements
- Additional language support
- More cultural content
- API optimizations

### Low Priority
- Code refactoring
- Documentation improvements
- Test coverage
- Development tooling

## 📞 Getting Help

- Join our [Discord community](https://discord.gg/urbaniq)
- Ask questions in GitHub Discussions
- Email: contributors@urbaniq.app

## 🏆 Recognition

Contributors will be:
- Listed in the README.md
- Mentioned in release notes
- Invited to contributor events
- Given special Discord roles

Thank you for helping make UrbanIQ better! 🙏