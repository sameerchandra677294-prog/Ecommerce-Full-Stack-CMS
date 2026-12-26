"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/ui/data-table-features"
import CellAction from "./cell-action"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type ProductColumn = {
  id: string
  name : string
  price : string
  size : string
  category : string
  color : string
  isFeatured : boolean
  isArchived : boolean
  createdAt : string
  
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ProductColumn>()

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
  }),
  columnHelper.accessor("isArchived", {
    header: "Archived",
  }),
  columnHelper.accessor("isFeatured", {
    header: "Featured",
  }),
   columnHelper.accessor("price", {
    header: "Price",
  }),
   columnHelper.accessor("category", {
    header: "Category",
  }),
  
   columnHelper.accessor("size", {
    header: "Size",
  }),
   columnHelper.accessor("color", {
    header: "Color",
    cell : ({row}) =>(
      <div className="flex items-center gap-x-2">
        {row.original.color}
        <div
          className="h-6 w-6 rounded-full border"
          style={{backgroundColor : row.original.color}}
        />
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