import Card from "./components/card"

function App () {
  const pokemons = [
    {
    id:1,
    nome:"pikachu",
    tipo:"eletrico",
    imagem:"pikachu.jpg"
    },
     {
    id:2,
    nome:"gengar",
    tipo:"dark",
    imagem:"gengar.jpg"
    },
    {
    id:3,
    nome:"rayquaza",
    tipo:"dragão",
    imagem:"ray.jpg"
    },

  ]

  return (
    <>
      {pokemons.map((pokemon) =>
        <Card
          key={pokemon.id}
          nome={pokemon.nome}
          tipo={pokemon.tipo}
          imagem={pokemon.imagem}
          />
      )}
    </>
  )
}

export default App
