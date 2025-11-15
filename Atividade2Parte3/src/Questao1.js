const produtosJSON = `{
  "itens": [
    {
      "id": 1,
      "nome": "Notebook Gamer",
      "preco": 2999.99,
      "categoria": "eletronicos",
      "tags": ["tecnologia", "computacao", "gamer"]
    },
    {
      "id": 2,
      "nome": "Mesa Escritório",
      "preco": 450.50,
      "categoria": "moveis",
      "tags": ["escritorio", "madeira", "profissional"]
    }
  ]
}`;

function listar(json) {

  const dados = JSON.parse(json);

  const lista = [];


  for (let i = 0; i < dados.itens.length; i++) {
    let produto = dados.itens[i];

  
    let texto = produto.nome + " - R$ " + produto.preco +
    " (Categoria: " + produto.categoria + ")";

    lista.push(texto);
  }

  return lista;
}

console.log(listar(produtosJSON));