import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Ensure index.html exists
const indexPath = path.join(__dirname, 'index.html');
const scsHtmlPath = path.join(__dirname, 'scs-rg.html');

if (!fs.existsSync(indexPath) && fs.existsSync(scsHtmlPath)) {
  fs.copyFileSync(scsHtmlPath, indexPath);
}

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else if (fs.existsSync(scsHtmlPath)) {
    res.sendFile(scsHtmlPath);
  } else {
    res.status(404).send('Not Found');
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
