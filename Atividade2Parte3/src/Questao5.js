const queryString = "Categoria=Eletrônicos&Preço=500&Marca=Samsung&Avalição=4.5";

function parseQueryString(query) {
  
  const partes = query.split("&");

  const resultado = {};

  for (let i = 0; i < partes.length; i++) {
    let pedaco = partes[i]; 

    let separado = pedaco.split("=");
    let chave = separado[0];
    let valor = separado[1];

    if (!isNaN(valor)) {

      if (valor.includes(".")) {
        valor = parseFloat(valor);
      } else {
        valor = parseInt(valor);
      }
    }

    resultado[chave] = valor;
  }

  return resultado;
}

console.log(parseQueryString(queryString));
