'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function submitTemplate(formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const description = formData.get('description') as string;
  const notion_url = formData.get('url') as string;
  const priceType = formData.get('priceType') as string;
  const priceStr = formData.get('price') as string;
  
  const is_free = priceType === 'free';
  const price = is_free ? 0 : parseFloat(priceStr) || 0;
  
  // Basic validation
  if (!name || !category || !description || !notion_url) {
    console.error('Semua field wajib diisi');
    return;
  }

  // Insert into Supabase
  const { error } = await supabase.from('templates').insert({
    name,
    category,
    description,
    notion_url,
    is_free,
    price,
    creator: 'Community User', // Hardcoded for now until Auth is implemented
    thumbnail: '/template1.png', // Fallback thumbnail
    features: '[]',
    rating: 0,
    reviews: 0,
    downloads: 0
  });

  if (error) {
    console.error('Error inserting template:', error);
    return;
  }

  // Also increment category count
  const { data: catData } = await supabase.from('categories').select('count').eq('id', category).single();
  if (catData) {
    await supabase.from('categories').update({ count: catData.count + 1 }).eq('id', category);
  }

  revalidatePath('/');
  revalidatePath('/templates');
  revalidatePath(`/categories/${category}`);
  
  redirect('/templates');
}
