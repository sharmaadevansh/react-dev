const vscode = require('vscode');
const path = require('path');
const { analyzeCode } = require('./analyzer');
const { generateAiExplanation } = require('./aiService');

let debounceTimer = undefined;
let statusBarItem = undefined;

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // 1. Status Bar indicator
  statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusBarItem.command = 'autodoc.toggleAutoGenerate';
  updateStatusBar(true);
  statusBarItem.show();
  context.subscriptions.push(statusBarItem);

  // 2. Debounced typing listener (runs when typing)
  const changeSubscription = vscode.workspace.onDidChangeTextDocument((event) => {
    const config = vscode.workspace.getConfiguration('autodoc');
    const isEnabled = config.get('enabled', true);
    if (!isEnabled) return;

    const doc = event.document;
    if (shouldIgnoreDocument(doc)) return;

    // Reset debounce timer on every keystroke
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    const delay = config.get('debounceDelayMs', 2500);

    debounceTimer = setTimeout(() => {
      processDocument(doc);
    }, delay);
  });

  // 3. Save listener (runs immediately on Ctrl + S)
  const saveSubscription = vscode.workspace.onDidSaveTextDocument((doc) => {
    const config = vscode.workspace.getConfiguration('autodoc');
    const isEnabled = config.get('enabled', true);
    const triggerOnSave = config.get('triggerOnSave', true);

    if (!isEnabled || !triggerOnSave) return;
    if (shouldIgnoreDocument(doc)) return;

    processDocument(doc);
  });

  // 4. Command: Generate Now (Manual trigger from Command Palette)
  const generateCommand = vscode.commands.registerCommand('autodoc.generateNow', () => {
    const editor = vscode.window.activeTextEditor;
    if (editor) {
      if (shouldIgnoreDocument(editor.document)) {
        vscode.window.showWarningMessage('AutoDoc: Current file is not eligible for documentation.');
        return;
      }
      processDocument(editor.document, true);
    } else {
      vscode.window.showInformationMessage('AutoDoc: Open a code file first!');
    }
  });

  // 5. Command: Toggle Auto-Generate On/Off
  const toggleCommand = vscode.commands.registerCommand('autodoc.toggleAutoGenerate', async () => {
    const config = vscode.workspace.getConfiguration('autodoc');
    const currentState = config.get('enabled', true);
    await config.update('enabled', !currentState, vscode.ConfigurationTarget.Global);
    updateStatusBar(!currentState);
    vscode.window.showInformationMessage(`AutoDoc Companion is now ${!currentState ? 'Enabled' : 'Paused'}.`);
  });

  context.subscriptions.push(changeSubscription, saveSubscription, generateCommand, toggleCommand);
}

function deactivate() {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }
}

function updateStatusBar(isEnabled) {
  if (!statusBarItem) return;
  if (isEnabled) {
    statusBarItem.text = '$(book) AutoDoc: Active';
    statusBarItem.tooltip = 'AutoDoc Companion is actively listening. Click to pause.';
  } else {
    statusBarItem.text = '$(circle-slash) AutoDoc: Paused';
    statusBarItem.tooltip = 'AutoDoc is paused. Click to resume.';
  }
}

function shouldIgnoreDocument(doc) {
  if (doc.isUntitled) return true;
  if (doc.uri.scheme !== 'file') return true;

  const fileName = doc.fileName;

  // CRITICAL: Prevent infinite loop! Ignore generated readme and markdown files
  if (fileName.endsWith('.readme.md')) return true;
  if (fileName.endsWith('.md')) return true;

  // Ignore system, temp, or package directories
  if (
    fileName.includes('node_modules') ||
    fileName.includes('.git') ||
    fileName.includes('dist') ||
    fileName.includes('build')
  ) {
    return true;
  }

  // Only target standard code files
  const supportedExtensions = ['.js', '.jsx', '.ts', '.tsx', '.py', '.html', '.css', '.vue', '.svelte'];
  const ext = path.extname(fileName).toLowerCase();
  return !supportedExtensions.includes(ext);
}

async function processDocument(doc, manual = false) {
  try {
    const code = doc.getText();
    if (!code || code.trim().length === 0) return;

    if (statusBarItem) {
      statusBarItem.text = '$(sync~spin) AutoDoc: Updating...';
    }

    const baseName = path.basename(doc.fileName);
    const targetFileName = `${baseName}.readme.md`;
    const targetFilePath = path.join(path.dirname(doc.fileName), targetFileName);
    const targetUri = vscode.Uri.file(targetFilePath);

    const config = vscode.workspace.getConfiguration('autodoc');
    const apiKey = config.get('geminiApiKey', '');

    let content = null;

    // Optional AI Generation if API key is provided
    if (apiKey && apiKey.trim() !== '') {
      content = await generateAiExplanation(code, baseName, apiKey);
    }

    // Fallback to offline educational analyzer
    if (!content) {
      content = analyzeCode(code, baseName, doc.languageId);
    }

    // Write file using VS Code Workspace FileSystem API
    const encoder = new TextEncoder();
    await vscode.workspace.fs.writeFile(targetUri, encoder.encode(content));

    updateStatusBar(true);

    if (manual) {
      vscode.window.showInformationMessage(`Generated: ${targetFileName}`);
    }

    // Optional: open side-by-side preview
    const openSide = config.get('openSideBySide', false);
    if (openSide && manual) {
      await vscode.commands.executeCommand('markdown.showPreviewToSide', targetUri);
    }
  } catch (err) {
    console.error('AutoDoc generation failed:', err);
    if (statusBarItem) {
      statusBarItem.text = '$(error) AutoDoc: Error';
      setTimeout(() => updateStatusBar(true), 3000);
    }
  }
}

module.exports = {
  activate,
  deactivate
};
