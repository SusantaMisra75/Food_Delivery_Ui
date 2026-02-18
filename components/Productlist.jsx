import Productcard from "./Productcard";

export default function Productlist({ products, onAdd }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((item) => (
        <Productcard key={item.id} item={item} onAdd={onAdd} />
      ))}
    </div>
  );
}