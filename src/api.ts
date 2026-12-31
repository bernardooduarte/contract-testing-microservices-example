export type Pedido = {
    id: number;
    product: string;
    value: number;
    status: 'PENDENTE' | 'APROVADO' | 'CANCELADO';
};

export const getPedidos = async (
    baseUrl: string = process.env.ORDER_API_URL ?? 'http://localhost:8080',
): Promise<Pedido[]> => {
    const response = await fetch(`${baseUrl}/pedidos`, { cache: 'no-store' });

    if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
    }

    return response.json();
};
