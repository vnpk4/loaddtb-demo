const link = "http://localhost:8080/products";
export const getApi = () =>
{
    return fetch(link).then((response) => response.json())
}