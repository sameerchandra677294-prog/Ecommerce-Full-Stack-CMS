'use client'

import { Button } from "@/components/ui/button"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"

import { Plus } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import type { SizeColumn } from "./columns"
import { DataTable } from "@/components/ui/data-table"

import {columns} from "./columns"
import Apilist from "@/components/ui/api-list"


interface SizeColumnProps {
    data : SizeColumn[]
}

export default function SizeColumn({data} : SizeColumnProps) {

    const router = useRouter();
    const params = useParams();
    return (
        <>
            <div className=" flex items-center justify-between">
                <Heading title={`Sizes (${data.length})`} description="Manage Sizes for your store" />

                <Button onClick={()=> router.push(`/${params.storeId}/sizes/new`)}>
                    <Plus className="h-4 w-4" />
                    Add New
                </Button>
            </div>
            <Separator/>
            <DataTable searchKey="name" columns={columns} data={data}/> 
            <Heading title="API" description="API calls for Sizes"/>
            <Separator/>
            <Apilist entityIdName="sizeId" entityName="sizes" />
        </>

    )
}