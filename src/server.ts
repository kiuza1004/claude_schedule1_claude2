import express, { Request, Response } from 'express';
import { readItems, createItem, updateItem, deleteItem } from './index';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/items', (_req: Request, res: Response) => {
  res.json(readItems());
});

app.post('/api/items', (req: Request, res: Response) => {
  const item = req.body;
  createItem(item);
  res.status(201).json({ message: '생성 완료', item });
});

app.put('/api/items/:index', (req: Request, res: Response) => {
  const index = parseInt(req.params.index as string);
  updateItem(index, req.body);
  res.json({ message: '수정 완료' });
});

app.delete('/api/items/:index', (req: Request, res: Response) => {
  const index = parseInt(req.params.index as string);
  deleteItem(index);
  res.json({ message: '삭제 완료' });
});

app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`);
});
