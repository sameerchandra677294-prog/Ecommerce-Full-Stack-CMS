'use client'

import { Button } from "@/components/ui/button"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"

import { Plus } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { BillboardColumn } from "./columns"
import { DataTable } from "@/components/ui/data-table"

import {columns} from "./columns"
import Apilist from "@/components/ui/api-list"


interface BillboardClientProps {
    data : BillboardColumn[]
}

export default function BillboardClient({data} : BillboardClientProps) {

    const router = useRouter();
    const params = useParams();
    return (
        <>
            <div className=" flex items-center justify-between">
                <Heading title={`Billboards (${data.length})`} description="Manage billboards for your store" />

                <Button onClick={()=> router.push(`/${params.storeId}/billboards/new`)}>
                    <Plus className="h-4 w-4" />
                    Add New
                </Button>
            </div>
            <Separator/>
            <DataTable searchKey="label" columns={columns} data={data}/> 
            <Heading title="API" description="API calls for Billboards"/>
            <Separator/>
            <Apilist entityIdName="billboardId" entityName="billboards" />
        </>

    )
}