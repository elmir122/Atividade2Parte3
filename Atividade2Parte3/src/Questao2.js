const texto = "JavaScript é uma linguagem de programação. JavaScript é versátil e JavaScript é poderoso.";

function analisar(texto) {

  let palavras = texto.replace(/[.,]/g, "").split(" ");

  let totalPalavras = palavras.length;

  let frequencia = [];
  for (let i = 0; i < palavras.length; i++) {
    let palavra = palavras[i];
    let encontrada = false;

    for (let j = 0; j < frequencia.length; j++) {
      if (frequencia[j].palavra === palavra) {
        frequencia[j].frequencia++;
        encontrada = true;
      }
    }

    if (!encontrada) {
      frequencia.push({ palavra: palavra, frequencia: 1 });
    }
  }

  let somaTamanhos = 0;
  for (let i = 0; i < palavras.length; i++) {
    somaTamanhos += palavras[i].length;
  }
  let tamanhoMedioPalavras = somaTamanhos / totalPalavras;

  return {
    totalPalavras: totalPalavras,
    frequenciaPalavras: frequencia,
    tamanhoMedioPalavras: tamanhoMedioPalavras
  };
}

console.log(analisar(texto));
