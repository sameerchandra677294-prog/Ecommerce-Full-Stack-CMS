'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Size } from "@/lib/generated/prisma/client"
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

import useOrigin from "@/hooks/use-origin"
import ImageUpload from "@/components/ui/image-upload"

interface SizeFormProps {
    initialData: Size | null
}

const formSchema = z.object({
    name: z.string().min(1),
    value: z.string().min(1)
})

type SizeFormValue = z.infer<typeof formSchema>;

export default function SizeForm({ initialData }: SizeFormProps) {

    const params = useParams();
    const router = useRouter()

    

    const title = initialData ? "Edit Size" : "Create Size";
    const description = initialData ? 'Edit Size' : "Add a new Size";
    const toasMessage = initialData ? 'Size updated' : "Size created."
    const actions = initialData ? 'Save Changes' : 'Create';


    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<SizeFormValue>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData || {
            name: '',
            value: ''
        }
    })

    const onSubmit = async (data: SizeFormValue) => {
        try {
            setLoading(true)
            if (initialData) {
                await axios.patch(`/api/${params.storeId}/sizes/${params.sizeId}`, data);
            }else{
                await axios.post(`/api/${params.storeId}/sizes`, data);
            }
            router.refresh();
            router.push(`/${params.storeId}/sizes`)
            toast.success(toasMessage)
        } catch (error) {
            toast.error('Someting went wrong');
        } finally {
            setLoading(false)
        }
    }

    const onDelete = async () => {
        try {
            setLoading(true);
            await axios.delete(`/api/${params.storeId}/sizes/${params.sizeId}`)
            router.refresh();
            router.push(`/${params.storeId}/sizes`)
            toast.success('Size deleted')
        } catch (error) {
            toast.error("Make sure you have removed all the products using this size first.")
        } finally {
            setLoading(false);
            setOpen(false)
        }
    }

    return (
        <>
            <AlertModal isOpen={open} onClose={() => setOpen(false)} loading={loading} onConfirm={onDelete} />


            <div className="flex items-center justify-between">
                <Heading title={title} description={description} />

                {initialData && (
                    <Button disabled={loading} variant="destructive" size='icon' onClick={() => setOpen(true)}>
                        <Trash className="h-4 w-4" />
                    </Button>
                )}

            </div>

            <Separator />

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
                
                <div className="grid grid-cols-3 gap-8">
                    <Controller control={form.control}
                        name="name"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input disabled={loading} placeholder="Size Name" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="value"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="value">Value</FieldLabel>
                                <Input disabled={loading} placeholder="Size Value" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                </div>
                <Button disabled={loading} className={"mt-auto"} type="submit">
                    {actions}
                </Button>
            </form>
            


        </>

    )
}