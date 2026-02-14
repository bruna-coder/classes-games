class Heroi:
    def __init__(self, nome, idade, tipo):
        self.nome = nome
        self.idade = idade
        self.tipo = tipo

    def atacar(self):
        # Estrutura de decisão para definir o ataque conforme o tipo
        if self.tipo == "mago":
            ataque = "magia"
        elif self.tipo == "guerreiro":
            ataque = "espada"
        elif self.tipo == "monge":
            ataque = "artes marciais"
        elif self.tipo == "ninja":
            ataque = "shuriken"
        else:
            ataque = "um ataque desconhecido"

        # Exibe a mensagem final
        print(f"O {self.tipo} atacou usando {ataque}")


# Exemplos de uso da classe
herois = [
    Heroi("Arthas", 30, "guerreiro"),
    Heroi("Merlin", 150, "mago"),
    Heroi("Shaolin", 40, "monge"),
    Heroi("Hanzo", 25, "ninja")
]

# Laço de repetição para mostrar os ataques de cada herói
for heroi in herois:
    heroi.atacar()
