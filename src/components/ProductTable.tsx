import type { Product } from '../types/product';

interface Props {
  products: Product[];
}

export function ProductTable({ products }: Props) {
  if (products.length === 0) {
    return <p className="empty-msg">No products found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Colour</th>
            <th>Price</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>
                <span className="colour-badge" style={{ background: p.colour.toLowerCase() }}>
                  {p.colour}
                </span>
              </td>
              <td>${p.price.toFixed(2)}</td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
