import { randomUUID } from 'crypto';

const data = [
  { id: '1', code: 'WELCOME10', amount: 10, active: true },
];

export const discountRepository = {
  async getAll() {
    return [...data];
  },
  async getById(id) {
    return data.find((d) => d.id === id) || null;
  },
  async findByCode(code) {
    return data.find((d) => d.code === code) || null;
  },
  async create(partial) {
    const entity = {
      id: partial.id ?? randomUUID(),
      code: partial.code,
      amount: partial.amount,
      active: partial.active ?? true,
    };
    data.push(entity);
    return entity;
  },
  async update(id, changes) {
    const idx = data.findIndex((d) => d.id === id);
    if (idx === -1) return null;
    data[idx] = { ...data[idx], ...changes };
    return data[idx];
  },
  async remove(id) {
    const idx = data.findIndex((d) => d.id === id);
    if (idx === -1) return false;
    data.splice(idx, 1);
    return true;
  },
};
