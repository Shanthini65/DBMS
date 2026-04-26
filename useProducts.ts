import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Product, ProductFormData } from '../types';

export function useProducts(searchQuery: string, selectedCategory: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase.from('products').select('*').order('created_at', { ascending: false });

      if (selectedCategory !== 'All') {
        query = query.eq('category', selectedCategory);
      }

      if (searchQuery.trim()) {
        query = query.ilike('name', `%${searchQuery.trim()}%`);
      }

      const { data, error: fetchError } = await query;
      if (fetchError) throw fetchError;
      setProducts(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (formData: ProductFormData): Promise<boolean> => {
    try {
      const { error: insertError } = await supabase.from('products').insert([{
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity, 10),
        category: formData.category,
        image_url: formData.image_url,
      }]);
      if (insertError) throw insertError;
      await fetchProducts();
      return true;
    } catch {
      return false;
    }
  };

  const updateProduct = async (id: string, formData: ProductFormData): Promise<boolean> => {
    try {
      const { error: updateError } = await supabase.from('products').update({
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity, 10),
        category: formData.category,
        image_url: formData.image_url,
      }).eq('id', id);
      if (updateError) throw updateError;
      await fetchProducts();
      return true;
    } catch {
      return false;
    }
  };

  const deleteProduct = async (id: string): Promise<boolean> => {
    try {
      const { error: deleteError } = await supabase.from('products').delete().eq('id', id);
      if (deleteError) throw deleteError;
      await fetchProducts();
      return true;
    } catch {
      return false;
    }
  };

  return { products, loading, error, addProduct, updateProduct, deleteProduct, refetch: fetchProducts };
}
