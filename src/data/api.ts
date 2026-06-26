import { supabase } from '@/lib/supabase';
import { Template } from './mockData';

export async function getCategories() {
  const { data, error } = await supabase.from('categories').select('*').order('name');
  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
  return data;
}

export async function getTemplates() {
  const { data, error } = await supabase.from('templates').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching templates:', error);
    return [];
  }
  
  // Format the data to match our Template type since features is a JSONB array
  return data.map(t => ({
    ...t,
    isFree: t.is_free,
    features: Array.isArray(t.features) ? t.features : JSON.parse(t.features || '[]')
  })) as Template[];
}

export async function getTemplateById(id: string) {
  const { data, error } = await supabase.from('templates').select('*').eq('id', id).single();
  if (error || !data) {
    return null;
  }
  return {
    ...data,
    isFree: data.is_free,
    features: Array.isArray(data.features) ? data.features : JSON.parse(data.features || '[]')
  } as Template;
}

export async function getTemplatesByCategory(categoryId: string) {
  const { data, error } = await supabase.from('templates').select('*').eq('category', categoryId);
  if (error) {
    return [];
  }
  return data.map(t => ({
    ...t,
    isFree: t.is_free,
    features: Array.isArray(t.features) ? t.features : JSON.parse(t.features || '[]')
  })) as Template[];
}
