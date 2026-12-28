"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/ui/data-table-features"


// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type OrderColumn = {
  id: string
  phone : string
  address : String
  isPaid : boolean,
  totalPrice : string,
  products : string
  createdAt : string
  
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, OrderColumn>()

export const columns = columnHelper.columns([
  columnHelper.accessor("products", {
    header: "Products",
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
  }),
  columnHelper.accessor("address", {
    header: "Address",
  }),
  columnHelper.accessor("totalPrice", {
    header: "Total Price",
  }),
  columnHelper.accessor("isPaid", {
    header: "Paid",
  }),
  
  

  
])