import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { Character } from "../service/api";
import { Link } from "@tanstack/react-router";

const col = createColumnHelper<Character>();

const columns = [
  col.display({
    id: "avatar",
    header: "Image",
    cell: ({ row }) => (
      <img
        src={row.original.image}
        alt={row.original.name}
        width={100}
        className="rounded-xl mr-14"
      />
    ),
  }),
  col.accessor("name", {
    header: "Name",
    cell: (info) => {
      const c = info.row.original;
      return <Link to={`/characters/${Number(c.id)}`}>{c.name}</Link>;
    },
  }),
  col.accessor((c) => c.status, { id: "status", header: "Status" }),
  col.accessor((c) => c.species, { id: "species", header: "Species" }),
  col.accessor((c) => c.gender, { id: "gender", header: "Gender" }),
  col.accessor((c) => c.location.name, {
    id: "location",
    header: "Last known location",
  }),
];

function CharacterTable({ data }: { data: Character[] }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((h) => (
              <th
                key={h.id}
                className="text-left text-xl border-b-1 text-gray-200 px-8"
              >
                {flexRender(h.column.columnDef.header, h.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((r) => (
          <tr key={r.id}>
            {r.getVisibleCells().map((c) => (
              <td key={c.id} className="border-b-1 border-white p-2">
                {flexRender(c.column.columnDef.cell, c.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CharacterTable;
