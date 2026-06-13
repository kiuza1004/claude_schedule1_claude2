import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(__dirname, '../data.json');

beforeAll(() => {
  fs.writeFileSync(dataFilePath, JSON.stringify([]));
});
