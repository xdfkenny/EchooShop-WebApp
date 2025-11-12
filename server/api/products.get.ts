import { defineEventHandler } from 'h3'

const mockProducts = [
  { id: 1, name: '绿茶瓶装', sku: 'GT-001', category: '饮料', image: '/placeholder.png', prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 }, inventory: 120, status: 'active' },
  { id: 2, name: '纯牛奶', sku: 'MILK-02', category: '乳制品', image: '/placeholder.png', prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 }, inventory: 40, status: 'inactive' },
  { id: 3, name: '蛋糕切片', sku: 'CK-003', category: '糕点', image: '/placeholder.png', prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 }, inventory: 25, status: 'active' },
  { id: 4, name: '即食面', sku: 'NOOD-04', category: '方便食品', image: '/placeholder.png', prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' },
  { id: 5, name: 'TEST', sku: 'NOOD-05', category: 'TEST1', image: '/placeholder.png', prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' }
]

export default defineEventHandler(() => {
  return mockProducts
})
