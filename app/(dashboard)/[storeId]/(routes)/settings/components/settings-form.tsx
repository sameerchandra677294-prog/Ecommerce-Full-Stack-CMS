'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Store } from "@/lib/generated/prisma/client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Trash } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import * as z from 'zod'
import { Input } from "@/components/ui/input";
import { useState } from "react"
import toast from "react-hot-toast"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import AlertModal from "@/components/modals/alert-modal"
import ApiAlert from "@/components/ui/api-alert"
import useOrigin from "@/hooks/use-origin"

interface SettingsFormProps {
    initialData: Store
}

const formSchema = z.object({
    name : z.string().min(1)
})

type  SettingsFormValue = z.infer<typeof formSchema>;

export default function SettingsForm({ initialData }: SettingsFormProps) {

    const params = useParams();
    const router = useRouter()

    const origin = useOrigin()

    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<SettingsFormValue>({
        resolver : zodResolver(formSchema),
        defaultValues : initialData
    })

    const onSubmit = async(data: SettingsFormValue)=>{
        try{
            setLoading(true)
            await axios.patch(`/api/stores/${params.storeId}`,data);
            router.refresh();
            toast.success('Store updated')
        }catch(error){
            toast.error('Someting went wrong');
        }finally{
            setLoading(false)
        }
    }

    const onDelete = async()=>{
        try{
            setLoading(true);
            await axios.delete(`/api/stores/${params.storeId}`)
            router.refresh();
            router.push('/')
            toast.success('Store deleted')
        }catch(error){
            toast.error("Make sure you have removed all the products and categories first.")
        }finally{
            setLoading(false);
            setOpen(false)
        }
    }

    return (
        <>
        <AlertModal isOpen={open} onClose={()=> setOpen(false)} loading={loading} onConfirm={onDelete} />

        
            <div className="flex items-center justify-between">
                <Heading title='Settings' description='Manage store preferences' />
                <Button disabled={loading} variant="destructive" size='icon' onClick={() =>setOpen(true)}>
                    <Trash className="h-4 w-4" />
                </Button>
            </div>

            <Separator/>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
                <div className="grid grid-cols-3 gap-8">
                    <Controller control={form.control}
                        name="name"
                        render={({ field, fieldState }) => (
                            <Field data-invalid = {fieldState.invalid}>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input disabled={loading} placeholder="Store Name" {...field} aria-invalid={ fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]}/>}
                                
                            </Field>
                        )}
                    />
                </div>
                    <Button disabled={loading} className={"mt-auto"} type="submit">
                        Save changes
                    </Button>
            </form>
            <Separator />
            <ApiAlert title="NEXT_PUBLIC_API_URL" description={`${origin}/api/${params.storeId}`} variant="public" />

        </>

    )
}