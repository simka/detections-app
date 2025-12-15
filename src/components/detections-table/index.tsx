import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    getFilteredRowModel,
} from "@tanstack/react-table"

import { type Category, type Detection, type Service, type SeverityLevel } from "@/types"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { DebouncedInput } from "@/components/debounced-input"

import { columns } from './columns'
import { Button } from "../ui/button"
import { SeverityFilter } from "./filters/severity-filter"
import { ServiceFilter } from "./filters/service-filter"
import { CategoryFilter } from "./filters/category-filter"

interface DetectionsTableProps {
    detections: Detection[]
}
export function DetectionsTable({ detections }: DetectionsTableProps) {
    const table = useReactTable({
        data: detections,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    })

    return (
        <div className="flex flex-col h-full">
            <div className="mb-5">
                <DebouncedInput
                    placeholder="Search by detection name"
                    className="mb-3"
                    value={table.getColumn('title')?.getFilterValue() as string ?? ""}
                    onChange={value => table.getColumn('title')?.setFilterValue(value)}
                />
                <div className="mb-3 flex gap-3">
                    <SeverityFilter
                        value={table.getColumn("severity")?.getFilterValue() as SeverityLevel ?? ""}
                        onChange={value => table.getColumn('severity')?.setFilterValue(value)}
                    />
                    <ServiceFilter
                        value={table.getColumn("service")?.getFilterValue() as Service ?? ""}
                        onChange={value => table.getColumn('service')?.setFilterValue(value)}
                    />
                    <CategoryFilter
                        value={table.getColumn("categoryRef")?.getFilterValue() as Category ?? ""}
                        onChange={value => table.getColumn('categoryRef')?.setFilterValue(value)}
                    />
                </div>
                <Button onClick={() => table.resetColumnFilters()}>
                    Reset all filters
                </Button>
            </div>
            <div className="overflow-auto flex-1 rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}