import { createItem, readItems, updateItem, deleteItem } from './index';

createItem({ id: 1, name: 'Apple' });
createItem({ id: 2, name: 'Banana' });
createItem({ id: 3, name: 'Cherry' });

console.log('=== 전체 목록 ===');
console.log(readItems());

updateItem(1, { id: 2, name: 'Blueberry' });
console.log('\n=== 2번 항목 수정 후 ===');
console.log(readItems());

deleteItem(0);
console.log('\n=== 1번 항목 삭제 후 ===');
console.log(readItems());
