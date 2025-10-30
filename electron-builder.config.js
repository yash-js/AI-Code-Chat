export default {
  appId: 'com.owlcursor.app',
  productName: 'OwlCursor',
  directories: {
    output: 'release'
  },
  files: [
    'dist/**/*',
    'main/**/*',
    'node_modules/**/*'
  ],
  win: {
    target: 'nsis'
  },
  mac: {
    target: 'dmg'
  },
  linux: {
    target: ['AppImage', 'deb'],
    category: 'Development',
    desktop: {
      Name: 'OwlCursor',
      Comment: 'Local AI Coding Assistant',
      Categories: 'Development;TextEditor;Utility;',
      Keywords: 'ai;coding;assistant;ollama;',
    }
  }
}

