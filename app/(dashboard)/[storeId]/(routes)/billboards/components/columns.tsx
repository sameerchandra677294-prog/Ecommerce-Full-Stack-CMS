"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/ui/data-table-features"
import CellAction from "./cell-action"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type BillboardColumn = {
  id: string
  label : string
  createdAt : string
  
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, BillboardColumn>()

export const columns = columnHelper.columns([
  columnHelper.accessor("label", {
    header: "Label",
  }),
  columnHelper.accessor("createdAt", {
    header: "Date",
  }),
  
  columnHelper.display({
    id : "action",
    cell : ({row})=> <CellAction data = {row.original}/>
  })

  
])