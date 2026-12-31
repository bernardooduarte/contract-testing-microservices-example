import { createOrderApi } from './server';

createOrderApi().listen(8080, () => console.log('OrderAPI em http://localhost:8080/pedidos'));
