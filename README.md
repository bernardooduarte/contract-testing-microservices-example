# Testes de contrato com Pact entre dois serviços

O frontend (Next.js) registra o que espera da API de pedidos. A API é verificada contra esse registro. Se alguém renomear um campo que a tela usa, o teste do provider falha antes da publicação.

```text
consumer (Jest) ──gera──> contrato ──publica──> Pact Broker ──verifica──> provider
```

## Como rodar

Requisitos: Node.js 22 e Docker (só para o broker).

```bash
npm ci
npm test                 # gera o contrato e verifica o provider, sem broker
```

Com o broker:

```bash
docker compose up -d --wait
npm run test:consumer
npm run pact:publish
PACT_BROKER_BASE_URL=http://localhost:9292 npm run test:provider
```

Os contratos e o resultado da verificação aparecem em http://localhost:9292. No PowerShell, defina a variável antes: `$env:PACT_BROKER_BASE_URL="http://localhost:9292"`.

Para ver a tela, rode `npm run provider` em um terminal e `npm run dev` em outro.

## O que é testado

| Teste | Arquivo |
| --- | --- |
| O frontend lê a lista de pedidos e trata a falha da API | `__tests__/consumer.test.ts` |
| O provider cumpre o contrato | `__tests__/provider.test.ts` |
| Um provider que renomeia `product` é reprovado | `__tests__/provider.test.ts` |

## Limites

- O provider é um servidor Node pequeno, com dados fixos. Uma versão em Java chegou a ser planejada e não foi feita.
- O broker é local, sem autenticação e perde os dados ao ser removido. Um time usaria um broker compartilhado e o `can-i-deploy` antes de publicar.

Uma versão ainda menor, sem frontend nem broker, está em [cdct-testing](https://github.com/bernardooduarte/cdct-testing).
