class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    // Estrutura de decisão para definir o ataque conforme o tipo
    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// Criando alguns heróis
const herois = [
  new Heroi("Arthas", 30, "guerreiro"),
  new Heroi("Merlin", 150, "mago"),
  new Heroi("Shaolin", 40, "monge"),
  new Heroi("Hanzo", 25, "ninja")
];

// Laço de repetição para mostrar os ataques
for (let heroi of herois) {
  heroi.atacar();
}
