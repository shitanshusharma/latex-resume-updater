# Contributing to LaTeX Resume Updater

Thank you for your interest in contributing to LaTeX Resume Updater! This document provides guidelines and information for contributors.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/latex-resume-updater.git
   cd latex-resume-updater
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables**:
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key

## Development Workflow

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** and test them thoroughly

3. **Run the development server**:
   ```bash
   npm start
   ```

4. **Test your changes** in the browser

5. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Add: brief description of your changes"
   ```

6. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request** on GitHub

## Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components focused and single-purpose

### CSS/Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and typography
- Use semantic color names when possible

### File Organization
- Keep components in the `src/` directory
- Use descriptive file names
- Group related functionality together
- Keep the project structure clean and logical

## Types of Contributions

### Bug Reports
When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots if applicable

### Feature Requests
For new features, please:
- Describe the feature clearly
- Explain the use case and benefits
- Consider implementation complexity
- Check if similar features already exist

### Code Contributions
- Follow existing code patterns
- Add appropriate tests
- Update documentation as needed
- Ensure all existing tests pass

## Testing

Before submitting a pull request:
1. **Test your changes** thoroughly in the browser
2. **Test different scenarios** (empty inputs, long text, special characters)
3. **Test on different browsers** if possible
4. **Verify the build process** works:
   ```bash
   npm run build
   ```

## API Usage Guidelines

When working with the OpenAI API:
- Be mindful of API costs and rate limits
- Test with smaller inputs when possible
- Handle API errors gracefully
- Don't commit API keys or sensitive data

## Documentation

When contributing:
- Update README.md if you add new features
- Add comments to complex code
- Update this CONTRIBUTING.md if you add new guidelines
- Keep documentation clear and up-to-date

## Commit Message Format

Use clear, descriptive commit messages:
- `Add: new feature description`
- `Fix: bug description`
- `Update: what was changed`
- `Remove: what was removed`
- `Docs: documentation changes`

## Pull Request Process

1. **Ensure your branch is up to date** with the main branch
2. **Write a clear description** of your changes
3. **Reference any related issues**
4. **Add screenshots** if UI changes are involved
5. **Request review** from maintainers

## Code Review

All submissions require review. We may ask you to:
- Make changes to your code
- Add tests
- Update documentation
- Clarify your implementation

## Questions?

If you have questions about contributing:
- Open an issue with the "question" label
- Check existing issues and discussions
- Reach out to maintainers

## Thank You

Your contributions help make this project better for everyone. We appreciate your time and effort!

---

**Note**: By contributing to this project, you agree that your contributions will be licensed under the same MIT License that covers the project.