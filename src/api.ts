export const getPedidos = async (baseUrl: string = 'http://localhost:8080') => {
    const response = await fetch(`${baseUrl}/pedidos`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(`Erro na API: ${response.statusText}`);
    }

    return response.json();
};