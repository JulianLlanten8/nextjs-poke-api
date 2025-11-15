import type { Metadata } from "next";
import { CardCounter } from "@/shopping-cart/components/CardCounter";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Cart of shopping",
};

export default function CounterPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span>Productos en carrito de compras</span>
      {/* Se podrían recibir datos desde el server y enviarlos al client del componente por las Props */}
      <CardCounter value={10} />
    </div>
  );
}
