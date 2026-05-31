const {app, BrowserWindow} = require('electron');
function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 1600,
    });
    win.loadFile('index.html');
}
app.whenReady().then(createWindow);