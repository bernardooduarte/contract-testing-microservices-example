# 🤝 POC: Testes de Contrato com Pact (Microserviços)

Este projeto demonstra a implementação de **Contract Testing** entre um Frontend (Consumer) e uma API (Provider), garantindo que ambos se comuniquem corretamente antes de ir para produção.

## 🛠️ Tecnologias Utilizadas

| Componente | Tecnologia |
|-----------|-----------|
| **Consumer** | Next.js (Frontend) |
| **Provider** | Java (Backend API - *Em construção*) |
| **Contract Broker** | Pact Broker (Docker) |
| **Testes** | Jest + Pact JS |

## 📋 Pré-requisitos

- Node.js (v18+)
- Docker & Docker Compose

## 🚀 Como Rodar o Projeto

### 1. Subir a Infraestrutura (Pact Broker)

O "Cartório" de contratos precisa estar rodando para receber as validações.

```bash
docker-compose up -d
# O Broker ficará disponível em: http://localhost:9292
```

### 2. Publicar Contratos

**Via script local:**
```bash
node publish.cjs
```

**Via Docker (Pact CLI):**
```bash
docker run --rm \
    -v "${PWD}:/app" \
    pactfoundation/pact-cli:latest \
    publish /app/pacts \
    --consumer-app-version 1.0.0 \
    --broker-base-url http://host.docker.internal:9292 \
    --tag dev
```

---

**Desenvolvido para fins de estudo sobre Microserviços e Qualidade de Software.**