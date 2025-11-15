const dadosSensiveis = {
  usuarios: [
    {
      cpf: "123.456.789-00",
      cartaoCredito: "5555-6666-7777-8888",
      telefone: "(11) 99999-9999",
      nome: "Fulano de Tal"
    }
  ],
  metadata: {
    ip: "192.168.1.100",
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
  }
};

function sanitizar(dados) {

  const copia = JSON.parse(JSON.stringify(dados));

  for (let i = 0; i < copia.usuarios.length; i++) {
    let usuario = copia.usuarios[i];

    let partesCpf = usuario.cpf.split("-");
    usuario.cpf = "***.***.***-" + partesCpf[1];

    let ultimosDigitos = usuario.cartaoCredito.slice(-4);
    usuario.cartaoCredito = "****-****-****-" + ultimosDigitos;

    let ddd = usuario.telefone.slice(0, 4);
    let ultimos4 = usuario.telefone.slice(-4); 
    usuario.telefone = ddd + " *****-" + ultimos4;
  }


  let tokenOriginal = copia.metadata.token;
  let primeiros10 = tokenOriginal.slice(0, 10);
  copia.metadata.token = primeiros10 + "...";

  return copia;
}

console.log(sanitizar(dadosSensiveis));

