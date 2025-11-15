const usuariosJSON = `[
  {"nome": " carlos silva ", "email": "CARLOS@EMAIL.COM", "idade": "25"},
  {"nome": "MARIA", "email": "maria@email.com", "idade": "30"},
  {"nome": "João Santos", "email": "joao@email.com", "idade": "17"}
]`;

function normalizar(json) {
  const usuarios = JSON.parse(json);

  const usuariosNormalizados = usuarios.map(usuario => {
    
    const nomeFormatado = usuario.nome.trim()
      .split(" ")
      .map(parte => parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase())
      .join(" ");

  
    const email = usuario.email.toLowerCase();

  
    let emailValido = false;
    if (email.includes("@") && email.includes(".") && email.indexOf("@") < email.lastIndexOf(".")) {
      emailValido = true;
    }

    const idade = Number(usuario.idade);
    const maiorDeIdade = idade >= 18;

    return {
      nome: nomeFormatado,
      email: email,
      emailValido: emailValido,
      idade: idade,
      maiorDeIdade: maiorDeIdade
    };
  });

  return usuariosNormalizados;
}

console.log(normalizar(usuariosJSON));
