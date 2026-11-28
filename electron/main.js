const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

function buatJendela() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    minWidth: 360,
    minHeight: 600,
    title: 'Simulasi Kriptografi',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'docs', 'index.html'));
  // tautan luar dibuka di browser, bukan di jendela aplikasi
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}

app.whenReady().then(() => {
  buatJendela();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) buatJendela(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
