'use server';

import type { CartItem } from '@/types';
import { z } from 'zod';

const orderSchema = z.object({
    customerDetails: z.object({
        name: z.string(),
        phone: z.string(),
        email: z.string().email(),
        address: z.string(),
        comment: z.string().optional(),
    }),
    orderItems: z.array(z.any()), // Simplified for example
    total: z.number(),
});

type OrderPayload = z.infer<typeof orderSchema>;

export async function submitOrder(payload: OrderPayload) {
  const validation = orderSchema.safeParse(payload);

  if (!validation.success) {
    console.error('Invalid order payload:', validation.error.flatten());
    return { success: false, message: 'Invalid data provided.' };
  }

  try {
    // Simulate sending data to an external service (Telegram, Bitrix24, EmailJS, etc.)
    console.log('--- NEW ORDER RECEIVED ---');
    console.log('Customer:', validation.data.customerDetails);
    console.log('Total: $', validation.data.total.toFixed(2));
    console.log('Items:');
    validation.data.orderItems.forEach((item: CartItem) => {
        console.log(`- ${item.product.name} (x${item.quantity})`);
    });
    console.log('--- END OF ORDER ---');

    // Simulate network delay
    await new Promise(res => setTimeout(res, 1000));
    
    // In a real app, you would handle the response from the API here.
    // For this MVP, we'll assume it's always successful.

    return { success: true };

  } catch (error) {
    console.error('Failed to submit order:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
