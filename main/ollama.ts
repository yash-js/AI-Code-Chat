import { spawn, ChildProcess } from 'child_process'
import * as http from 'http'

let ollamaProcess: ChildProcess | null = null

/**
 * Check if Ollama server is already running
 */
async function isOllamaRunning(): Promise<boolean> {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 11434,
      path: '/api/tags',
      method: 'GET',
      timeout: 3000,
    }

    const req = http.request(options, (res) => {
      // Any 2xx or 3xx status means the server is running
      resolve(res.statusCode !== undefined && res.statusCode >= 200 && res.statusCode < 400)
    })

    req.on('error', () => {
      // ECONNREFUSED means nothing is listening on that port
      // Other errors might also indicate server is down
      resolve(false)
    })

    req.on('timeout', () => {
      req.destroy()
      resolve(false)
    })

    req.end()
  })
}

/**
 * Get Ollama executable command
 * Works cross-platform if Ollama is in PATH
 */
function getOllamaCommand(): string {
  const platform = process.platform
  if (platform === 'win32') {
    return 'ollama.exe'
  } else if (platform === 'linux' || platform === 'darwin') {
    // On Linux (including Pop!_OS) and macOS, use 'ollama' command
    // It should be in PATH if installed via package manager or official installer
    return 'ollama'
  }
  return 'ollama' // Default fallback
}

/**
 * Start Ollama server if not already running
 */
export async function ensureOllamaRunning(): Promise<void> {
  try {
    // Check if already running - try a few times in case server is starting up
    let isRunning = await isOllamaRunning()
    
    // Retry once after a short delay if first check fails (server might be starting)
    if (!isRunning) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      isRunning = await isOllamaRunning()
    }
    
    if (isRunning) {
      console.log('Ollama server is already running')
      return
    }

    console.log('Ollama server not detected. Attempting to start...')

    const command = getOllamaCommand()
    const args = ['serve']

    // Spawn Ollama process
    // On Windows, use shell to find executable in PATH
    // On Linux/macOS, don't use shell (better security and process handling)
    const isWindows = process.platform === 'win32'
    const spawnOptions: any = {
      stdio: 'ignore', // Hide output
      detached: false,
    }
    
    // Only use shell on Windows; on Linux/Pop!_OS it works without shell
    if (isWindows) {
      spawnOptions.shell = true
    } else {
      // On Linux, ensure we can find the command even if PATH isn't fully set
      // Ollama on Linux is typically installed in /usr/bin/ollama or /usr/local/bin/ollama
      spawnOptions.env = {
        ...process.env,
        PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin',
      }
    }
    
    ollamaProcess = spawn(command, args, spawnOptions)

    ollamaProcess.on('error', (error) => {
      console.error('Failed to start Ollama:', error.message)
      console.error('Make sure Ollama is installed and available in PATH')
      console.error('Download from: https://ollama.com/download')
    })

    // Wait a bit for Ollama to start, then verify
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Verify it started
    const started = await isOllamaRunning()
    if (started) {
      console.log('Ollama server started successfully')
    } else {
      console.warn('Ollama server may not have started. Retrying in 3 seconds...')
      await new Promise((resolve) => setTimeout(resolve, 3000))
      
      // Final check
      const finalCheck = await isOllamaRunning()
      if (!finalCheck) {
        console.error('Ollama server failed to start. Please ensure Ollama is installed.')
        console.error('Download from: https://ollama.com/download')
      }
    }
  } catch (error) {
    console.error('Error ensuring Ollama is running:', error)
  }
}

/**
 * Stop Ollama server (if we started it)
 */
export function stopOllamaServer(): void {
  if (ollamaProcess) {
    console.log('Stopping Ollama server...')
    ollamaProcess.kill()
    ollamaProcess = null
  }
}
