export type ApiPage<T> = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: T[];
};
export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
};

export async function getCharacters(page: number): Promise<ApiPage<Character>> {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<ApiPage<Character>>;
}

export async function getCharacterDetails(id: number): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  //   console.log(await res.json());

  return res.json() as Promise<Character>;
}
