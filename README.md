# LaTeX Resume Updater

An AI-powered web application that tailors your LaTeX resume to specific job descriptions while preserving all formatting and structure.

## Features

- 🤖 **AI-Powered Optimization**: Uses OpenAI's GPT-4 to intelligently tailor resume content
- 📝 **LaTeX Preservation**: Maintains all LaTeX commands, formatting, and document structure
- 🎯 **Job-Specific Customization**: Optimizes content based on job descriptions and focus areas
- 📊 **Keyword Integration**: Naturally integrates relevant keywords from job postings
- 📋 **Change Summary**: Provides a detailed summary of modifications made
- 💾 **Export Options**: Copy to clipboard or download as .tex file
- 🎨 **Modern UI**: Clean, responsive interface built with React and Tailwind CSS

## Screenshots

The application features a clean, modern interface with:
- Input fields for LaTeX resume, job description, and optional focus areas
- Real-time processing with loading indicators
- Side-by-side comparison view
- Export functionality for tailored resumes

## Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS v4
- **AI Integration**: OpenAI GPT-4 API
- **Icons**: Lucide React
- **Build Tool**: Vite 7

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd latex-resume-updater
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
   - Add your API key to the `.env` file:
     ```
     VITE_OPENAI_API_KEY=your-openai-api-key-here
     ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## Usage

1. **Paste your LaTeX resume** in the first text area
2. **Add the job description** in the second text area
3. **Optionally specify focus areas** (e.g., "machine learning, Python experience, leadership skills")
4. **Click "Tailor Resume"** to process
5. **Review the tailored resume** and changes summary
6. **Copy or download** the optimized resume

## How It Works

The application uses AI to:

- **Preserve LaTeX Structure**: Keeps all commands, environments, and formatting intact
- **Update Content Only**: Modifies text content while maintaining document structure
- **Optimize for ATS**: Ensures keywords are naturally integrated for applicant tracking systems
- **Quantify Impact**: Includes metrics and numbers where possible
- **Focus on Relevance**: Prioritizes experiences and skills most relevant to the target role

## API Configuration

The application uses OpenAI's GPT-4 model with the following configuration:
- **Model**: `gpt-4o`
- **Max Tokens**: 4000
- **Temperature**: Default (balanced creativity and consistency)

## Project Structure

```
latex-resume-updater/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── public/
├── .env                 # Environment variables (not committed)
├── .env.example         # Environment variables template
├── .gitignore           # Git ignore rules
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── requirements.txt     # Python-style dependency list
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## Available Scripts

- `npm start` - Start development server
- `npm run dev` - Alternative development command
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENAI_API_KEY` | OpenAI API key for AI processing | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

**API Authentication Failed**
- Ensure your OpenAI API key is correctly set in the `.env` file
- Verify the API key is valid and has sufficient credits
- Restart the development server after updating the `.env` file

**Rate Limit Exceeded**
- Wait a few minutes before trying again
- Check your OpenAI usage limits at [OpenAI Platform](https://platform.openai.com/usage)
- Consider upgrading your OpenAI plan for higher rate limits

**Environment Variables Not Loading**
- Ensure the `.env` file is in the project root directory
- Verify the variable name starts with `VITE_`
- Restart the development server after making changes

**Build Issues**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility (v18+ recommended)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [OpenAI](https://openai.com/) for providing the AI capabilities
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Lucide React](https://lucide.dev/) for the icon library
- [Vite](https://vitejs.dev/) for the build tool

## Support

If you encounter any issues or have questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [Issues](https://github.com/your-repo/issues)
3. Create a new issue with detailed information about your problem

---

**Note**: This application requires an active OpenAI API key with sufficient credits. Make sure to monitor your usage to avoid unexpected charges.