import fs from 'fs';
import path from 'path';
import { readItems, createItem, updateItem, deleteItem } from '../index';

const dataFilePath = path.join(__dirname, '../data.json');

beforeEach(() => {
  fs.writeFileSync(dataFilePath, JSON.stringify([]));
});

afterAll(() => {
  fs.writeFileSync(dataFilePath, JSON.stringify([]));
});

describe('CRUD Operations', () => {
  it('should create and read items', () => {
    createItem({ id: 1, name: 'Test Item' });
    const items = readItems();
    expect(items).toEqual([{ id: 1, name: 'Test Item' }]);
  });

  it('should update an item', () => {
    createItem({ id: 1, name: 'Original' });
    updateItem(0, { id: 1, name: 'Updated' });
    expect(readItems()[0].name).toBe('Updated');
  });

  it('should delete an item', () => {
    createItem({ id: 1, name: 'To Delete' });
    deleteItem(0);
    expect(readItems()).toHaveLength(0);
  });

  it('should handle invalid index gracefully', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    updateItem(99, { id: 99, name: 'Ghost' });
    deleteItem(99);
    expect(spy).toHaveBeenCalledTimes(2);
    spy.mockRestore();
  });
});
