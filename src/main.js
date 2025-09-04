const { app, BrowserWindow } = require('electron');
const { autoUpdater } = require('electron-updater');

autoUpdater.checkForUpdatesAndNotify().catch((error) => {
  console.error('Error checking for updates:', error);
});

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });

  win.loadFile('index.html');
};

app.whenReady().then(() => {
  createWindow();

  autoUpdater.on('checking-for-update', () => {
    console.log('Checking for update...');
    logUpdateStatus('Checking for update...');
  });

  autoUpdater.on('update-available', () => {
    console.log('Update available');
    logUpdateStatus('Update available');
  });

  autoUpdater.on('update-not-available', () => {
    console.log('Update not available');
    logUpdateStatus('Update not available');
  });

  autoUpdater.on('update-downloaded', () => {
    console.log('Update downloaded');
    logUpdateStatus('Update downloaded');
  });
});

function logUpdateStatus(message) {
  console.log(message);
}
logUpdateStatus();
