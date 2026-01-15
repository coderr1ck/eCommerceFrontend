import { useState, useCallback } from 'react';
import { 
  getCategories as getCategoriesApi, 
  createCategory as createCategoryApi,
  updateCategory as updateCategoryApi,
  deleteCategory as deleteCategoryApi
} from '../services/api';

export function useCategories(initialParams = {}) {
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    pageNumber: 0,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const queryParams = {
        page: params.page ?? initialParams.page ?? 0,
        size: params.size ?? initialParams.size ?? 10,
        query: params.query ?? '',
      };

      const data = await getCategoriesApi(queryParams);
      
      setCategories(data.content || []);
      setPagination({
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        first: data.first,
        last: data.last,
      });
      
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch categories';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [initialParams.page, initialParams.size]);

  const createCategory = useCallback(async (categoryData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newCategory = await createCategoryApi(categoryData);
      return newCategory;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create category';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateCategory = useCallback(async (id, categoryData) => {
    try {
      setIsLoading(true);
      setError(null);
      const updatedCategory = await updateCategoryApi(id, categoryData);
      return updatedCategory;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update category';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteCategory = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);
      await deleteCategoryApi(id);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete category';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    categories,
    pagination,
    isLoading,
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    clearError,
  };
}
