const items = [
  { id: 1, name: "Dosa", price: 40 },
  { id: 2, name: "Tea", price: 10 },
  { id: 3, name: "Biriyani", price: 80 },
];

export default function Menu() {
  return (
    <div>
      <h1>Menu</h1>
      {items.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price}
        </div>
      ))}
    </div>
  );
}
