// SPDX-License-Identifier: GPL-3.0-or-later
const vscode = require('vscode');

function activate(context) {
  const cmd = vscode.commands.registerCommand('voidstationscript.run', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;
    await editor.document.save();
    const file = editor.document.fileName;
    const term = vscode.window.terminals.find(t => t.name === 'VoidStationScript')
      || vscode.window.createTerminal('VoidStationScript');
    term.show();
    term.sendText(`vsscript "${file}"`);
  });
  context.subscriptions.push(cmd);
}

module.exports = { activate, deactivate() {} };
