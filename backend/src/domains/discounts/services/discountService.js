import { discountRepository } from '../repositories/discountRepository.js';
import { validateDiscount } from '../schemas/discount.js';

export const discountService = {
  async list() {
    return discountRepository.getAll();
  },
  async get(id) {
    return discountRepository.getById(id);
  },
  async create(payload) {
    const { valid, errors } = validateDiscount(payload);
    if (!valid) throw new Error(`invalid discount: ${errors.join(', ')}`);
    const existing = await discountRepository.findByCode(payload.code);
    if (existing) throw new Error('discount code already exists');
    return discountRepository.create(payload);
  },
  async update(id, changes) {
    if (changes.code) {
      const existing = await discountRepository.findByCode(changes.code);
      if (existing && existing.id !== id) throw new Error('discount code already exists');
    }
    return discountRepository.update(id, changes);
  },
  async remove(id) {
    return discountRepository.remove(id);
  },
};
