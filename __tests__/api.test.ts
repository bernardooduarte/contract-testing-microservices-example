import { PactV3, MatchersV3 } from '@pact-foundation/pact';
import path from 'path';
import { getPedidos } from '../src/api';

const provider = new PactV3({
    consumer: 'FrontendNextJS',
    provider: 'OrderAPI',
    dir: path.resolve(process.cwd(), 'pacts'),
});

describe('Contrato com OrderAPI', () => {
    it('deve retornar uma lista de pedidos corretamente', async () => {

        provider.addInteraction({
            states: [{ description: 'existem pedidos cadastrados' }],
            uponReceiving: 'um pedido para listar pedidos',
            withRequest: {
                method: 'GET',
                path: '/pedidos',
            },
            willRespondWith: {
                status: 200,
                body: MatchersV3.eachLike({
                    id: MatchersV3.integer(1),
                    product: MatchersV3.string("Notebook Gamer"),
                    value: MatchersV3.number(3500.00),
                    status: MatchersV3.regex("PENDENTE|APROVADO|CANCELADO", "PENDENTE"),
                }),
            },
        });

        await provider.executeTest(async (mockServer) => {

            const resposta = await getPedidos(mockServer.url);

            expect(resposta).toHaveLength(1);
            expect(resposta[0].product).toBe("Notebook Gamer");
        });
    });
});