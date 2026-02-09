/* eslint-disable @typescript-eslint/no-require-imports */
const pactLib = require('@pact-foundation/pact');
const path = require('path');


const Publisher = pactLib.Publisher || (pactLib.default && pactLib.default.Publisher);


if (!Publisher) {
  console.log("Debug - O que veio na importação:", pactLib);
  console.error("Erro: Não foi possível encontrar a classe Publisher na biblioteca.");
  process.exit(1);
}

const publisher = new Publisher({
  pactFilesOrDirs: [path.resolve(process.cwd(), 'pacts')],
  pactBroker: 'http://localhost:9292',
  consumerVersion: '1.0.0',
  tags: ['dev']
});

publisher.publishPacts()
  .then(() => console.log("Contrato publicado com sucesso no Broker!"))
  .catch(e => console.error("Erro ao publicar:", e));