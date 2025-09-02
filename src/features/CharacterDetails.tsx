import { useParams, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getCharacterDetails } from "../service/api";

export default function CharacterDetailPage() {
  const { id } = useParams({ from: "/characters/$id" }) as { id: number };
  const storedCurrent = Number(localStorage.getItem("LocalStoredPage") ?? "1");
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["character", id],
    queryFn: () => getCharacterDetails(Number(id)),
  });

  if (id) {
    console.log(id);
  }

  if (isLoading) return <p>Loading…</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  return (
    <div className="m-6">
      <Link to={`/characters?page=${storedCurrent || 1}`}>← Back to list</Link>
      <div className="flex gap-4 mt-4">
        <img
          src={data!.image}
          alt={data!.name}
          width={180}
          height={180}
          className="rounded-xl"
        />
        <div>
          <h2>{data!.name}</h2>
          <p>
            <b>Status:</b> {data!.status}
          </p>
          <p>
            <b>Species:</b> {data!.species}
          </p>
          <p>
            <b>Gender:</b> {data!.gender}
          </p>
          <p>
            <b>Origin:</b> {data!.origin.name}
          </p>
          <p>
            <b>Location:</b> {data!.location.name}
          </p>
          <button
            className="transition-colors m-4 rounded-xl border-1 border-solid border-transparent text-xl font-medium cursor-pointer bg-gray-800 disabled:text-gray-500 py-2.5 px-5 disabled:bg-gray-700"
            onClick={() => refetch()}
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
