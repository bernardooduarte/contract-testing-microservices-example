import http from 'node:http';

import type { Pedido } from '../src/api';

export const PEDIDOS: Pedido[] = [
    { id: 1, product: 'Notebook Gamer', value: 3500, status: 'PENDENTE' },
    { id: 2, product: 'Monitor', value: 899.9, status: 'APROVADO' },
];

/** Provider de exemplo, com dados fixos em memória. */
export function createOrderApi(pedidos: Pedido[] = PEDIDOS) {
    return http.createServer((req, res) => {
        const encontrado = req.method === 'GET' && req.url === '/pedidos';
        res.writeHead(encontrado ? 200 : 404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(encontrado ? pedidos : { error: 'Não encontrado' }));
    });
}
