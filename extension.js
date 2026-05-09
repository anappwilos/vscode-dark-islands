const vscode = require('vscode');

const THEME_LABEL = 'Islands Dark';
const PREVIOUS_THEME_KEY = 'islandsDark.previousColorTheme';
const AUTO_APPLIED_KEY = 'islandsDark.autoAppliedTheme';
const AUTO_APPLY_SETTING = 'islandsDark.autoApplyTheme';
const RESTORE_ACTION = 'Restore Previous Theme';

/**
 * @param {vscode.ExtensionContext} context
 */
async function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('islandsDark.applyTheme', () =>
      applyTheme(context, { showConfirmation: true })
    ),
    vscode.commands.registerCommand('islandsDark.restorePreviousTheme', () => restorePreviousTheme(context))
  );

  const shouldAutoApply = vscode.workspace
    .getConfiguration()
    .get(AUTO_APPLY_SETTING, true);

  if (shouldAutoApply && !context.globalState.get(AUTO_APPLIED_KEY, false)) {
    await applyTheme(context, { showConfirmation: false });
    await context.globalState.update(AUTO_APPLIED_KEY, true);
  }
}

/**
 * Applies Islands Dark and stores the previous theme so users can restore it.
 *
 * @param {vscode.ExtensionContext} context
 * @param {{ showConfirmation: boolean }} options
 */
async function applyTheme(context, { showConfirmation }) {
  const workbench = vscode.workspace.getConfiguration('workbench');
  const currentTheme = workbench.get('colorTheme');

  if (currentTheme === THEME_LABEL) {
    if (showConfirmation) {
      vscode.window.showInformationMessage(`${THEME_LABEL} is already active.`);
    }
    return;
  }

  if (currentTheme && !context.globalState.get(PREVIOUS_THEME_KEY)) {
    await context.globalState.update(PREVIOUS_THEME_KEY, currentTheme);
  }

  await workbench.update('colorTheme', THEME_LABEL, vscode.ConfigurationTarget.Global);

  if (showConfirmation) {
    vscode.window.showInformationMessage(
      `${THEME_LABEL} applied. Run "Islands Dark: Restore Previous Theme" to revert.`
    );
    return;
  }

  const selection = await vscode.window.showInformationMessage(
    `${THEME_LABEL} applied automatically.`,
    RESTORE_ACTION
  );

  if (selection === RESTORE_ACTION) {
    await restorePreviousTheme(context);
  }
}

/**
 * Restores the theme saved before Islands Dark changed the user setting.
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
  await context.globalState.update(AUTO_APPLIED_KEY, true);
  vscode.window.showInformationMessage(`Restored previous color theme: ${previousTheme}.`);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
