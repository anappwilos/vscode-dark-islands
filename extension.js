const vscode = require('vscode');

const THEME_LABEL = 'Islands Dark';
const APPLY_ON_STARTUP_SETTING = 'islandsDark.applyThemeOnStartup';
const FIRST_RUN_KEY = 'islandsDark.themeApplied';

/**
 * @param {vscode.ExtensionContext} context
 */
async function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('islandsDark.applyTheme', async () => {
      await applyTheme(true);
      await context.globalState.update(FIRST_RUN_KEY, true);
    })
  );

  const shouldApplyOnStartup = vscode.workspace
    .getConfiguration()
    .get(APPLY_ON_STARTUP_SETTING, true);

  if (shouldApplyOnStartup && !context.globalState.get(FIRST_RUN_KEY, false)) {
    await applyTheme(false);
    await context.globalState.update(FIRST_RUN_KEY, true);
  }
}

async function applyTheme(showConfirmation) {
  const workbench = vscode.workspace.getConfiguration('workbench');

  if (workbench.get('colorTheme') !== THEME_LABEL) {
    await workbench.update('colorTheme', THEME_LABEL, vscode.ConfigurationTarget.Global);
  }

  if (showConfirmation) {
    vscode.window.showInformationMessage(`${THEME_LABEL} theme applied.`);
  }
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
