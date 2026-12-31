/** @jest-environment node */
import type http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';

import { Verifier } from '@pact-foundation/pact';

import { createOrderApi, PEDIDOS } from '../provider/server';

const contrato = path.resolve(process.cwd(), 'pacts/FrontendNextJS-OrderAPI.json');
const broker = process.env.PACT_BROKER_BASE_URL;

// Com o broker configurado, o contrato vem dele e o resultado é publicado.
const origem = broker
    ? {
          pactBrokerUrl: broker,
          consumerVersionSelectors: [{ latest: true }],
          publishVerificationResult: true,
          providerVersion: process.env.APP_VERSION ?? 'local',
      }
    : { pactUrls: [contrato] };

async function verificar(api: http.Server, opcoes: object) {
    let indisponivel = false;
    // Um proxy mínimo simula a falha pedida pelo estado do contrato.
    const [original] = api.listeners('request') as http.RequestListener[];
    api.removeAllListeners('request');
    api.on('request', (req, res) => {
        if (!indisponivel) return original(req, res);
        res.writeHead(503).end();
    });

    await new Promise<void>((pronto) => api.listen(0, '127.0.0.1', pronto));
    try {
        await new Verifier({
            provider: 'OrderAPI',
            providerBaseUrl: `http://127.0.0.1:${(api.address() as AddressInfo).port}`,
            logLevel: 'error',
            stateHandlers: {
                'existem pedidos cadastrados': async () => { indisponivel = false; },
                'o serviço está indisponível': async () => { indisponivel = true; },
            },
            ...opcoes,
        }).verifyProvider();
    } finally {
        await new Promise((fechado) => api.close(fechado));
    }
}

describe('Verificação do provider OrderAPI', () => {
    it('cumpre o contrato do frontend', async () => {
        await verificar(createOrderApi(), origem);
    });

    it('é reprovado quando muda um campo que o frontend usa', async () => {
        const semProduct = PEDIDOS.map(({ product, ...resto }) => ({ ...resto, produto: product }));
        const incompativel = createOrderApi(semProduct as never);

        await expect(verificar(incompativel, { pactUrls: [contrato] })).rejects.toThrow();
    });
});
