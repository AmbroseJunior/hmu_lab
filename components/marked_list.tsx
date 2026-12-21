export default function MarkedList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-gold pl-4">
          {item}
        </li>
      ))}
    </ul>
  );
}
