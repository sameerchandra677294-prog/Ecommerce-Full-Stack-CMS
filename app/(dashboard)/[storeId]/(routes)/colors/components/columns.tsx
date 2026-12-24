"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/ui/data-table-features"
import CellAction from "./cell-action"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type ColorColumn = {
  id: string
  name : string
  value : string
  createdAt : string
  
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ColorColumn>()

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
  }),
  columnHelper.accessor("value", {
    header: "Value",
    cell :({row}) =>(
      <div className=" flex items-center gap-x-2">
        {row.original.value}
        <div className="h-6 w-6 rounded-full border" style={{backgroundColor : row.original.value}}/>
      </div>
    )
  }),
  columnHelper.accessor("createdAt", {
    header: "Date",
  }),
  
  columnHelper.display({
    id : "action",
    cell : ({row})=> <CellAction data = {row.original}/>
  })

  
])