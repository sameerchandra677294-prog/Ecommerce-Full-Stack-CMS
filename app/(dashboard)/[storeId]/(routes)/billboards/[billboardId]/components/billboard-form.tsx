'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Billboard } from "@/lib/generated/prisma/client"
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
import ImageUpload from "@/components/ui/image-upload"

interface BillboardFormProps {
    initialData: Billboard | null
}

const formSchema = z.object({
    label: z.string().min(1),
    imageUrl: z.string().min(1)
})

type BillboardFormValue = z.infer<typeof formSchema>;

export default function BillboardForm({ initialData }: BillboardFormProps) {

    const params = useParams();
    const router = useRouter()

    const origin = useOrigin()

    const title = initialData ? "Edit Billboard" : "Create Billboard";
    const description = initialData ? 'Edit Billboard' : "Add a new Billboard";
    const toasMessage = initialData ? 'Billboard updated' : "Billboard created."
    const actions = initialData ? 'Save Changes' : 'Create';


    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<BillboardFormValue>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData || {
            label: '',
            imageUrl: ''
        }
    })

    const onSubmit = async (data: BillboardFormValue) => {
        try {
            setLoading(true)
            if (initialData) {
                await axios.patch(`/api/${params.storeId}/billboards/${params.billboardId}`, data);
            }else{
                await axios.post(`/api/${params.storeId}/billboards`, data);
            }
            router.refresh();
            router.push(`/${params.storeId}/billboards`)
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
            await axios.delete(`/api/${params.storeId}/billboard/${params.billboardId}`)
            router.refresh();
            router.push('/')
            toast.success('Billboard deleted')
        } catch (error) {
            toast.error("Make sure you have removed all the categories using this billboard first.")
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
                <Controller control={form.control}
                    name="imageUrl"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="Background image">Background image</FieldLabel>
                            <ImageUpload value={field.value ? [field.value] : []}
                                disabled={loading}
                                onChange={(url) => field.onChange(url)}
                                onRemove={() => field.onChange('')}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                        </Field>
                    )}
                />
                <div className="grid grid-cols-3 gap-8">
                    <Controller control={form.control}
                        name="label"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="label">label</FieldLabel>
                                <Input disabled={loading} placeholder="Billboard label" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                </div>
                <Button disabled={loading} className={"mt-auto"} type="submit">
                    {actions}
                </Button>
            </form>
            <Separator />


        </>

    )
}