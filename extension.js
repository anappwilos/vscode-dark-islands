const vscode = require('vscode');

const THEME_LABEL = 'Islands Dark';
const PREVIOUS_THEME_KEY = 'islandsDark.previousColorTheme';

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('islandsDark.applyTheme', () => applyTheme(context)),
    vscode.commands.registerCommand('islandsDark.restorePreviousTheme', () => restorePreviousTheme(context))
  );
}

/**
 * Applies Islands Dark only after an explicit user command.
 * The previous theme is stored so users can restore it before uninstalling.
 *
 * @param {vscode.ExtensionContext} context
 */
async function applyTheme(context) {
  const workbench = vscode.workspace.getConfiguration('workbench');
  const currentTheme = workbench.get('colorTheme');

  if (currentTheme === THEME_LABEL) {
    vscode.window.showInformationMessage(`${THEME_LABEL} is already active.`);
    return;
  }

  if (currentTheme) {
    await context.globalState.update(PREVIOUS_THEME_KEY, currentTheme);
  }

  await workbench.update('colorTheme', THEME_LABEL, vscode.ConfigurationTarget.Global);
  vscode.window.showInformationMessage(
    `${THEME_LABEL} applied. Run "Islands Dark: Restore Previous Theme" to revert.`
  );
}

/**
 * Restores the theme saved by the explicit apply command.
 *
 * @param {vscode.ExtensionContext} context
 */
async function restorePreviousTheme(context) {
  const previousTheme = context.globalState.get(PREVIOUS_THEME_KEY);

  if (!previousTheme) {
    vscode.window.showInformationMessage('No previous color theme was saved by Islands Dark.');
    return;
  }

  const workbench = vscode.workspace.getConfiguration('workbench');
  await workbench.update('colorTheme', previousTheme, vscode.ConfigurationTarget.Global);
  await context.globalState.update(PREVIOUS_THEME_KEY, undefined);
  vscode.window.showInformationMessage(`Restored previous color theme: ${previousTheme}.`);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
