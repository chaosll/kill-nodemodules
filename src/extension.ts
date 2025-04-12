import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      'extension.folderAction',
      async (uri: vscode.Uri) => {
        try {
          // get the current workspace folder
          const folderPath = uri.fsPath
          // delete the folder recursively, and no to recycle bin
          await vscode.workspace.fs.delete(vscode.Uri.file(folderPath), { recursive: true });
          vscode.window.showInformationMessage(`successfully delete: ${folderPath}`);
        } catch (error) {
          vscode.window.showErrorMessage(`error：${error}`)
        }
      }
    )
  )
}
