import { useState, useEffect, useCallback } from 'react';
import { 
  getProducts as getProductsApi, 
  createProduct as createProductApi,
  updateProduct as updateProductApi,
  deleteProduct as deleteProductApi
} from '../services/api';

export function useProducts(params = {}) {
  const {
    page = 0,
    size = 10,
    query = '',
    categoryId = '',
    skipInit = false
  } = params;

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    pageNumber: 0,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (manualParams) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const queryParams = {
        page: manualParams?.page ?? page,
        size: manualParams?.size ?? size,
        query: manualParams?.query ?? query,
        categoryId: manualParams?.categoryId ?? categoryId,
      };

      // Remove empty params
      Object.keys(queryParams).forEach(key => {
        if (queryParams[key] === '' || queryParams[key] === undefined || queryParams[key] === null) {
          delete queryParams[key];
        }
      });

      const data = await getProductsApi(queryParams);
      
      setProducts(data.content || []);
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
      const message = err.response?.data?.message || 'Failed to fetch products';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [page, size, query, categoryId]);

  const createProduct = useCallback(async (productData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newProduct = await createProductApi(productData);
      return newProduct;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create product';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProduct = useCallback(async (id, productData) => {
    try {
      setIsLoading(true);
      setError(null);
      const updatedProduct = await updateProductApi(id, productData);
      return updatedProduct;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update product';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);
      await deleteProductApi(id);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete product';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!skipInit) {
      fetchProducts();
    }
  }, [fetchProducts, skipInit]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    products,
    pagination,
    isLoading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    clearError,
    refetch: fetchProducts,
  };
}
