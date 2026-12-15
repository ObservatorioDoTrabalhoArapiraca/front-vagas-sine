import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
} from "@tanstack/react-table"

import UpdatedAt from "@/components/table/UpdatedAt"
import { useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react"
import { Input } from "../ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import type { TableFiltersProps } from "./TableFilters"
import TableFilters from "./TableFilters"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  filters: TableFiltersProps
  searchColumn?: string
  lastUpdatedAt?: string | Date | null
  searchPlaceholder?: string
  paginationState?: PaginationState
  setPaginationState?: Dispatch<SetStateAction<PaginationState>>
  totalPages?: number,
  totalCount?: number
}

export function DataTable<TData, TValue>({
  columns,
  data,
  filters,
  searchColumn,
  searchPlaceholder = "Buscar...",
  lastUpdatedAt,
}: DataTableProps<TData, TValue>) {

  
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    [])

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
      },
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    })
    

  return (
    <div className="overflow-hidden rounded-md">
      {filters && (
        <TableFilters
          escolaridade={filters.escolaridade}
          genero={filters.genero}
          observacao={filters.observacao}
          onDescricaoChange={filters.onDescricaoChange}
          onEscolaridadeChange={filters.onEscolaridadeChange}
          onGeneroChange={filters.onGeneroChange}
          onObservacaoChange={filters.onObservacaoChange}
          count={filters.count}
          onFiltersCleaned={filters.onFiltersCleaned}
        />
      )}
      {searchColumn && (
        <div className="flex items-center p-4">
          <Input
            placeholder={searchPlaceholder}
            value={
              (table.getColumn(searchColumn)?.getFilterValue() as string) ?? ""
            }
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              table.getColumn(searchColumn)?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
          />
        </div>
      )}
      <UpdatedAt updatedAt={lastUpdatedAt ?? undefined} />
      <span className="text-sm text-gray-900 p-4 font-bold ">
        Horário de Atendimento do SINE: 08:00 às 14:00 horas, de segunda-feira a
        sexta-feira.
      </span>
      <div className="rounded-md border mt-2">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="even:bg-gray-500/20"
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="border border-gray-500/20"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Sem Resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
