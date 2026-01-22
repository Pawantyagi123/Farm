import { useState } from 'react';
import { usePermissions } from './usePermissions';

export const useCRUD = ({ module, onSuccess, onError }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { hasPermission } = usePermissions();

  const create = async (data) => {
    if (!hasPermission(module, 'create')) {
      throw new Error('Permission denied');
    }

    try {
      setLoading(true);
      // Simulate ID generation
      const newItem = { ...data, id: Date.now().toString() };
      setItems(prev => [...prev, newItem]);
      onSuccess?.();
      return newItem;
    } catch (err) {
      setError(err.message);
      onError?.(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id, data) => {
    if (!hasPermission(module, 'update')) {
      throw new Error('Permission denied');
    }

    try {
      setLoading(true);
      const updatedItems = items.map(item =>
        item.id === id ? { ...item, ...data } : item
      );
      setItems(updatedItems);
      onSuccess?.();
    } catch (err) {
      setError(err.message);
      onError?.(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    if (!hasPermission(module, 'delete')) {
      throw new Error('Permission denied');
    }

    try {
      setLoading(true);
      setItems(prev => prev.filter(item => item.id !== id));
      onSuccess?.();
    } catch (err) {
      setError(err.message);
      onError?.(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getById = (id) => {
    return items.find(item => item.id === id);
  };

  return {
    items,
    loading,
    error,
    create,
    update,
    remove,
    getById,
    setItems,
    setError,
  };
};
