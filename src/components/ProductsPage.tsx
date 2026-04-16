import { useEffect, useState, type FormEvent } from 'react';
import { getProducts } from '../services/productService';
import { useAuth } from '../context/AuthContext';
import type { Product } from '../types/product';
import { ProductTable } from './ProductTable';
import { CreateProductDialog } from './CreateProductDialog';

export function ProductsPage() {
  const { logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [colourFilter, setColourFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchProducts(colour?: string) {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts(colour || undefined);
      setProducts(data);
    } catch {
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    fetchProducts(search.trim());
    setColourFilter(search.trim());
  }

  function handleClear() {
    setSearch('');
    setColourFilter('');
    fetchProducts();
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Products</h1>
        <button type="button" className="btn btn-secondary" onClick={logout}>
          Sign out
        </button>
      </header>

      <div className="toolbar">
        <form onSubmit={handleSearch} className="filter-form">
          <input
            type="text"
            placeholder="Filter by colour…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="filter-input"
          />
          <button type="submit" className="btn btn-secondary">Search</button>
          {colourFilter && (
            <button type="button" className="btn btn-ghost" onClick={handleClear}>
              Clear
            </button>
          )}
        </form>
        <CreateProductDialog onCreated={() => fetchProducts(colourFilter || undefined)} />
      </div>

      {loading && <p className="status-msg">Loading…</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && <ProductTable products={products} />}
    </div>
  );
}
