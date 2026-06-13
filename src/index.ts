import fs from 'fs';
import path from 'path';

interface Item {
  id: number;
  name: string;
  [key: string]: unknown;
}

const dataFilePath = path.join(__dirname, 'data.json');

function readData(): Item[] {
  if (!fs.existsSync(dataFilePath)) {
    return [];
  }
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data) as Item[];
  } catch {
    return [];
  }
}

function writeData(data: Item[]): void {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

function createItem(item: Item): void {
  const data = readData();
  data.push(item);
  writeData(data);
}

function readItems(): Item[] {
  return readData();
}

function updateItem(index: number, newItem: Item): void {
  const data = readData();
  if (index >= 0 && index < data.length) {
    data[index] = newItem;
    writeData(data);
  } else {
    console.error('Invalid index');
  }
}

function deleteItem(index: number): void {
  const data = readData();
  if (index >= 0 && index < data.length) {
    data.splice(index, 1);
    writeData(data);
  } else {
    console.error('Invalid index');
  }
}

export { readItems, createItem, updateItem, deleteItem };
export type { Item };
