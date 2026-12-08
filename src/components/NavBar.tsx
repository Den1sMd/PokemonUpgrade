import { useRef } from "react";

interface Pokemon {
  name: string;
  imgSrc?: string;
}

interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function NavBar({ setPokemonName, pokemonList }: NavBarProps) {
  const recent = useRef<string>("");
  function selectpok(nextName: string) {
    const actual = pokemonList.find((pok) => pok.name === nextName);

    if (actual?.name === "pikachu" && recent.current !== "pikachu") {
      alert("pika pikachu !!!");
    }

    recent.current = nextName;
    setPokemonName(nextName);
  }
  return (
    <>
      <nav>
        {pokemonList.map((pok) => (
          <button onClick={() => selectpok(pok.name)}>{pok.name}</button>
        ))}
      </nav>
    </>
  );
}

export default NavBar;
