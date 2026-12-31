/** @jest-environment node */
import path from 'node:path';

import { MatchersV3, PactV3 } from '@pact-foundation/pact';

import { getPedidos } from '../src/api';

const { eachLike, integer, number, regex, string } = MatchersV3;

const provider = new PactV3({
    consumer: 'FrontendNextJS',
    provider: 'OrderAPI',
    dir: path.resolve(process.cwd(), 'pacts'),
});

describe('Contrato com OrderAPI', () => {
    it('deve retornar uma lista de pedidos', async () => {
        provider.addInteraction({
            states: [{ description: 'existem pedidos cadastrados' }],
            uponReceiving: 'um pedido para listar pedidos',
            withRequest: { method: 'GET', path: '/pedidos' },
            willRespondWith: {
                status: 200,
                body: eachLike({
                    id: integer(1),
                    product: string('Notebook Gamer'),
                    value: number(3500.5),
                    status: regex('PENDENTE|APROVADO|CANCELADO', 'PENDENTE'),
                }),
            },
        });

        await provider.executeTest(async (mockServer) => {
            const pedidos = await getPedidos(mockServer.url);
            expect(pedidos).toEqual([
                { id: 1, product: 'Notebook Gamer', value: 3500.5, status: 'PENDENTE' },
            ]);
        });
    });

    it('deve sinalizar erro quando a API falha', async () => {
        provider.addInteraction({
            states: [{ description: 'o serviço está indisponível' }],
            uponReceiving: 'um pedido durante uma falha',
            withRequest: { method: 'GET', path: '/pedidos' },
            willRespondWith: { status: 503 },
        });

        await provider.executeTest(async (mockServer) => {
            await expect(getPedidos(mockServer.url)).rejects.toThrow('503');
        });
    });
});
