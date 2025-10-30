# OwlCursor 🦉

A local AI coding assistant desktop application built with Electron, React, TypeScript, and Tailwind CSS. Connects to Ollama running locally for AI-powered coding assistance.

## Features

- 💬 **Chat Interface**: Clean, ChatGPT-like UI with message history
- 🎨 **Syntax Highlighting**: Code blocks with syntax highlighting using highlight.js
- 📋 **Copy Code**: One-click copy button for each code block
- 🌊 **Streaming Responses**: Real-time streaming from Ollama API
- 🎯 **Dark Theme**: Professional dark-themed UI with glowing gradient header
- ✨ **Auto-scroll**: Automatically scrolls to latest messages
- 🆕 **New Chat**: Clear conversation with one click

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Ollama installed on your system

**Supported Platforms**: Windows, macOS, Linux (including Pop!_OS, Ubuntu, and other Debian-based distributions)

## Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

## Setting Up Ollama

### 1. Install Ollama

Download and install Ollama from [https://ollama.com/download](https://ollama.com/download)

**For Pop!_OS/Ubuntu/Debian Linux users**, you can also install via:
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Or download the `.AppImage` from the Ollama website.

### 2. Pull the StarCoder2 Model

```bash
ollama pull starcoder2:7b
```

**Note**: The app will automatically start the Ollama server when you launch it. You don't need to run `ollama serve` manually!

**Important**: 
- If you see an error like "bind: Only one usage of each socket address is normally permitted" when trying to run `ollama serve` manually, it means Ollama is already running. This is fine - the app will use the existing instance.
- On Windows, Ollama may start automatically as a background service after installation.
- On Linux (including Pop!_OS), Ollama may be running as a systemd service. The app will detect it and won't try to start a new instance.
- To verify Ollama is running: Open a browser and visit `http://localhost:11434/api/tags` - you should see a JSON response with your models, or run `ollama list` in terminal.

## Running the Application

### Development Mode

Start the app in development mode:

```bash
npm run dev
```

This will:
- Start the Vite dev server on `http://localhost:5173`
- Launch Electron automatically

The app will connect to Ollama at `http://localhost:11434/v1/chat/completions`

### Production Build

#### Step 1: Build the Application

Build both the main process and renderer:

```bash
npm run build
```

This compiles:
- TypeScript main process → `dist-electron/`
- React renderer → `dist/renderer/`

#### Step 2: Test the Production Build

Run the built application locally to test:

```bash
npm start
```

This will start Electron with the production build.

#### Step 3: Create Distributable Packages

Create platform-specific installers/distributables using electron-builder:

**For Windows:**
```bash
npm run build:win
```

Or manually:
```bash
npm run build
npx electron-builder --win
```

This creates an installer in the `release/` directory (`.exe` or `.msi` depending on configuration).

**For macOS:**
```bash
npm run build:mac
```

Or manually:
```bash
npm run build
npx electron-builder --mac
```

This creates a `.dmg` file in the `release/` directory.

**For Linux (Pop!_OS/Ubuntu/Debian):**
```bash
npm run build:linux
```

Or manually:
```bash
npm run build
npx electron-builder --linux
```

This creates both `.AppImage` and `.deb` packages in the `release/` directory:
- `.AppImage` - Portable, no installation needed (just make it executable: `chmod +x OwlCursor-*.AppImage && ./OwlCursor-*.AppImage`)
- `.deb` - Debian package for easy installation via `sudo dpkg -i OwlCursor_*.deb`

**Build for all platforms (if on macOS with proper signing):**
```bash
npm run build:all
```

Or manually:
```bash
npm run build
npx electron-builder --win --mac --linux
```

**Note**: Cross-platform building requires specific setup:
- To build Windows packages on Linux/macOS: Install Wine
- To build macOS packages: Must be on macOS with Xcode
- To build Linux packages: Works on any platform, but native build is recommended

#### Installer Output

All distributable packages will be in the `release/` directory:
- Windows: `OwlCursor Setup X.X.X.exe`
- macOS: `OwlCursor-X.X.X.dmg`
- Linux: `OwlCursor-X.X.X.AppImage` and `OwlCursor_X.X.X_amd64.deb`

## Project Structure

```
owlcursor/
├── main/                 # Electron main process
│   └── main.ts          # BrowserWindow setup
├── renderer/            # React frontend
│   ├── components/      # React components
│   │   ├── Header.tsx
│   │   ├── ChatWindow.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── MessageInput.tsx
│   │   └── CodeBlock.tsx
│   ├── App.tsx          # Main React app
│   ├── main.tsx         # React entry point
│   ├── index.html
│   └── index.css        # Tailwind styles
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Configuration

The app connects to Ollama at `http://localhost:11434/v1/chat/completions` by default.

To change the model, edit `renderer/App.tsx` and modify the `model` field in the fetch request:

```typescript
model: 'starcoder2:7b'  // Change to your preferred model
```

## Tech Stack

- **Electron**: Desktop application framework
- **React**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **highlight.js**: Syntax highlighting for code blocks

## Troubleshooting

### Ollama Connection Error

If you see connection errors:
1. **Verify Ollama is running**: 
   - Check if Ollama is running: Visit `http://localhost:11434/api/tags` in your browser
   - Run `ollama list` in terminal - if it works, Ollama is running
   - On Windows: Check Task Manager for "ollama" process
   - On Linux: Run `systemctl status ollama` or `ps aux | grep ollama`
2. **Verify Ollama is installed**: Make sure Ollama is installed from [https://ollama.com/download](https://ollama.com/download)
3. **Verify the model is installed**: Run `ollama list` to see installed models
4. **Pull the model if needed**: Run `ollama pull starcoder2:7b`
5. **Restart Ollama if needed**:
   - Windows: Restart the Ollama service from Services (services.msc) or restart your computer
   - Linux: Run `sudo systemctl restart ollama` or `pkill ollama` then restart the app
6. **Restart the app**: The app will automatically detect and use the running Ollama server

### Ollama Already Running (Port 11434 in Use)

If you see "bind: Only one usage of each socket address is normally permitted" when trying to run `ollama serve` manually:
- **This is normal!** It means Ollama is already running
- **You don't need to do anything** - just launch the app and it will use the existing Ollama instance
- The app automatically detects if Ollama is running and won't try to start a duplicate instance

### Port Already in Use

If port 5173 is already in use, modify `vite.config.ts` to use a different port.

## License

MIT

