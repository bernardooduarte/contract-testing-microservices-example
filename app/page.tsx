import { getPedidos } from "../src/api";

export const dynamic = "force-dynamic";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default async function Home() {
  const pedidos = await getPedidos().catch(() => null);

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Pedidos</h1>
      {pedidos ? (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Produto</th>
              <th>Valor</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id} className="border-b">
                <td className="py-2">{pedido.product}</td>
                <td>{moeda.format(pedido.value)}</td>
                <td>{pedido.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p role="alert">A API de pedidos não respondeu. Inicie-a com npm run provider.</p>
      )}
    </main>
  );
}
