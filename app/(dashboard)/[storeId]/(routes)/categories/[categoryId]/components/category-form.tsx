'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Billboard, Category } from "@/lib/generated/prisma/client"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"


interface CategoryFormProps {
    initialData: Category | null
    billboards: Billboard[]
}

const formSchema = z.object({
    name: z.string().min(1),
    billboardId: z.string().min(1)
})

type CategoryFormValue = z.infer<typeof formSchema>;

export default function CategoryForm({ initialData, billboards }: CategoryFormProps) {

    const params = useParams();
    const router = useRouter()



    const title = initialData ? "Edit Category" : "Create Category";
    const description = initialData ? 'Edit Category' : "Add a new Category";
    const toasMessage = initialData ? 'Category updated' : "Category created."
    const actions = initialData ? 'Save Changes' : 'Create';


    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<CategoryFormValue>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData || {
            name: '',
            billboardId: ''
        }
    })

    const onSubmit = async (data: CategoryFormValue) => {
        try {
            setLoading(true)
            if (initialData) {
                await axios.patch(`/api/${params.storeId}/categories/${params.categoryId}`, data);
            } else {
                await axios.post(`/api/${params.storeId}/categories`, data);
            }
            router.refresh();
            router.push(`/${params.storeId}/categories`)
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
            await axios.delete(`/api/${params.storeId}/categories/${params.categoryId}`)
            router.refresh();
            router.push(`/${params.storeId}/categories`)
            toast.success('Category deleted')
        } catch (error) {
            toast.error("Make sure you have removed all products using this category first.")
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
                                <Input disabled={loading} placeholder="Category label" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="billboardId"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="Billboard">Billboard</FieldLabel>
                                <Select
                                    items={billboards.map((billboard) => ({ label: billboard.label, value: billboard.id }))}
                                    disabled={loading}
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger id="billboardId" aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select a billboard" />

                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        {billboards.map((billboard) => (
                                            <SelectItem key={billboard.id} value={billboard.id}>
                                                {billboard.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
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