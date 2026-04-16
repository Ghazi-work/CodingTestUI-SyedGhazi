import { useRef, useState, type FormEvent } from 'react';
import { createProduct } from '../services/productService';
import type { CreateProductRequest } from '../types/product';

interface Props {
  onCreated: () => void;
}

export function CreateProductDialog({ onCreated }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [name, setName] = useState('');
  const [colour, setColour] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function open() {
    setName('');
    setColour('');
    setPrice('');
    setError('');
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function validate(): string | null {
    if (!name.trim()) return 'Name is required.';
    if (!colour.trim()) return 'Colour is required.';
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) return 'Price must be greater than 0.';
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setLoading(true);
    try {
      const payload: CreateProductRequest = {
        name: name.trim(),
        colour: colour.trim(),
        price: parseFloat(price),
      };
      await createProduct(payload);
      close();
      onCreated();
    } catch {
      setError('Failed to create product. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={open}>
        New Product
      </button>

      <dialog ref={dialogRef} className="dialog">
        <div className="dialog-header">
          <h2>New Product</h2>
          <button type="button" className="dialog-close" onClick={close} aria-label="Close">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="product-name">Name</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="field">
            <label htmlFor="product-colour">Colour</label>
            <input
              id="product-colour"
              type="text"
              value={colour}
              onChange={(e) => setColour(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="product-price">Price</label>
            <input
              id="product-price"
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <div className="dialog-actions">
            <button type="button" className="btn btn-secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create'}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
