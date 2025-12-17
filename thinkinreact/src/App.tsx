
import { useState } from 'react';
import './App.css'

function ProductCategoryRow({ category }: { category: string }) { // titolo fruit
  return (
    <tr>
      <th colSpan="2">
        {category}
      </th>
    </tr>
  );
}

function ProductRow({ product }: { product: Product }) { // row di ogni singolo frutto 
  const name = product.stocked ? product.name : // se il frutto non e in stock e rosso 
    <span style={{ color: 'red' }}>
      {product.name}
    </span>;

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}

type ProductTableProps = {
  products: Product[],
  filterText: string,
  inStockOnly: boolean
}

// padre all interno del quale continene la logica di filtrazione 
function ProductTable({ products, filterText, inStockOnly }: ProductTableProps) { // tabella name price che contiene tutto 
  const rows: React.ReactNode[] = [];
  let lastCategory: string | null = null;

  products.forEach((product: Product) => {
    // logica di filtrazione 
    if (product.name.toLocaleLowerCase().indexOf(filterText.toLowerCase()) === -1) {
      return; // salta se non matcha il testo di recerca
    }
    if(inStockOnly && !product.stocked){
      return; // Salta se chebox attivo e prodotto non in stock
    }


    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category} />
      );
    }
    rows.push(
      <ProductRow
        product={product}
        key={product.name} />
    );
    lastCategory = product.category;
  });

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}
type SearchBarProps = {
  filterText: string, 
  inStockOnly: boolean,
  onFilterTextChange: (text: string) => void;
  onInStockOnlyChange: (checked: boolean) => void; 


}
function SearchBar({ filterText, inStockOnly, onFilterTextChange, onInStockOnlyChange }: SearchBarProps) { // search text the user has entered 
  return (
    <form>
      <input
        type="text"
        value={filterText}
        placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
        />
        {" "}
        Only show products in stock
      </label>
    </form>
  );
}
type Product = {
  category: string;
  price: string;
  stocked: boolean;
  name: string;
}

type FilterProps = {
  products: Product[]
}
function FilterableProductTable({ products }: FilterProps) { // tabella che contiene tutto 
  // il padre continene e passa gli states ? 
  const [filterText, setFilterText] = useState<string>("");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false)


  return (
    <div>
      <SearchBar filterText={filterText} inStockOnly={inStockOnly} onFilterTextChange={setFilterText} onInStockOnlyChange={setInStockOnly} />
      <ProductTable products={products} filterText={filterText} inStockOnly={inStockOnly} />
    </div>
  );
}

const PRODUCTS = [ // lista products 
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
];

export default function App() {
  return <FilterableProductTable products={PRODUCTS} />;
}
