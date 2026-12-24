'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Color } from "@/lib/generated/prisma/client"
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

interface ColorFormProps {
    initialData: Color | null
}

const formSchema = z.object({
    name: z.string().min(1),
    value: z.string().min(4).regex(/^#/,{
        message : "String must be a valid hex code"
    })
})

type ColorFormValue = z.infer<typeof formSchema>;

export default function ColorForm({ initialData }: ColorFormProps) {

    const params = useParams();
    const router = useRouter()

    

    const title = initialData ? "Edit Color" : "Create Color";
    const description = initialData ? 'Edit Color' : "Add a new Color";
    const toasMessage = initialData ? 'Color updated' : "Color created."
    const actions = initialData ? 'Save Changes' : 'Create';


    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<ColorFormValue>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData || {
            name: '',
            value: ''
        }
    })

    const onSubmit = async (data: ColorFormValue) => {
        try {
            setLoading(true)
            if (initialData) {
                await axios.patch(`/api/${params.storeId}/colors/${params.colorId}`, data);
            }else{
                await axios.post(`/api/${params.storeId}/colors`, data);
            }
            router.refresh();
            router.push(`/${params.storeId}/colors`)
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
            await axios.delete(`/api/${params.storeId}/colors/${params.colorId}`)
            router.refresh();
            router.push(`/${params.colorId}/colors`)
            toast.success('Color deleted')
        } catch (error) {
            toast.error("Make sure you have removed all the products using this color first.")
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
                                <Input disabled={loading} placeholder="Color Name" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="value"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="value">Value</FieldLabel>
                                <div className="flex items-center gap-x-4">
                                    <Input disabled={loading} placeholder="Color Value" {...field} aria-invalid={fieldState.invalid} />
                                    <div className="border p-4 rounded-full" style={{backgroundColor : field.value}}/>
                                </div>
                                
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