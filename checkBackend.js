const { exec } = require('child_process');
const path = require('path');

const backendUrl = 'http://localhost:4000';

const http = require('http');
http.get(backendUrl, (res) => {
    console.log('Backend is running. Starting frontend...');
    startFrontend();
}).on('error', (err) => {
    console.error('Backend is not running:', err);
    process.exit(1); // Quittez le processus avec un code d'erreur
});

function startFrontend() {
    const frontendPath = path.resolve(__dirname, 'node_modules/.bin/webpack-dev-server');
    const child = exec(`webpack-dev-server --config webpack.config.js --mode development --open`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Erreur de démarrage du serveur frontend: ${error}`);
            return;
        }
        console.log(stdout);
        console.error(stderr);
    });
}
