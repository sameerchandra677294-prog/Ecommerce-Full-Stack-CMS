'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import Heading from "@/components/ui/Heading"
import { Separator } from "@/components/ui/separator"
import { Category, Color, Image, Product, Size } from "@/lib/generated/prisma/client"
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
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'

import useOrigin from "@/hooks/use-origin"
import ImageUpload from "@/components/ui/image-upload"
import { Checkbox } from "@/components/ui/checkbox"

interface ProductFormProps {
    initialData: (Omit<Product, "price"> & { price: number; images: Image[] }) | null
    categories: Category[];
    colors: Color[]
    sizes: Size[]
}

const formSchema = z.object({
    name: z.string().min(1),
    images: z.object({ url: z.string() }).array(),
    price: z.coerce.number().min(1),
    categoryId: z.string().min(1),
    colorId: z.string().min(1),
    sizeId: z.string().min(1),
    isFeatured: z.boolean().default(false).optional(),
    isArchived: z.boolean().default(false).optional()
})

type ProductFormValue = z.infer<typeof formSchema>;

export default function ProductForm({ initialData, categories, sizes, colors }: ProductFormProps) {

    const params = useParams();
    const router = useRouter()



    const title = initialData ? "Edit Product" : "Create Product";
    const description = initialData ? 'Edit Product' : "Add a new Product";
    const toasMessage = initialData ? 'Product updated' : "Product created."
    const actions = initialData ? 'Save Changes' : 'Create';


    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false);

    const form = useForm<z.input<typeof formSchema>, any, ProductFormValue>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData ? {
            ...initialData,
            price: parseFloat(String(initialData?.price))
        } : {
            name: '',
            images: [],
            price: 0,
            categoryId: '',
            colorId: '',
            sizeId: '',
            isFeatured: false,
            isArchived: false
        }
    })

    const onSubmit = async (data: ProductFormValue) => {
        try {
            setLoading(true)
            if (initialData) {
                await axios.patch(`/api/${params.storeId}/products/${params.productId}`, data);
            } else {
                await axios.post(`/api/${params.storeId}/products`, data);
            }
            router.refresh();
            router.push(`/${params.storeId}/products`)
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
            await axios.delete(`/api/${params.storeId}/products/${params.productId}`)
            router.refresh();
            router.push(`/${params.storeId}/products`)
            toast.success('Product deleted')
        } catch (error) {
            toast.error("Something went wrong")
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
                    name="images"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="images">Images</FieldLabel>
                            <ImageUpload value={field.value.map((image) => image.url)}
                                disabled={loading}
                                onChange={(url) => {
                                    const current = form.getValues("images");
                                    field.onChange([...current, { url }]);
                                }}
                                onRemove={(url) =>
                                    field.onChange(form.getValues("images").filter((img) => img.url !== url))
                                }
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                        </Field>
                    )}
                />
                <div className="grid grid-cols-3 gap-8">
                    <Controller control={form.control}
                        name="name"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input disabled={loading} placeholder="Product Name" {...field} aria-invalid={fieldState.invalid} />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="price"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="name">Price</FieldLabel>
                                <Input
                                    type="number"
                                    disabled={loading}
                                    placeholder="9.99"
                                    {...field}
                                    value={field.value as string | number | undefined}
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="categoryId"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="category">Category</FieldLabel>
                                <Select
                                    items={categories.map((category) => ({ label: category.name, value: category.id }))}
                                    disabled={loading}
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger id="billboardId" aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select a category" />

                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}



                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="sizeId"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="Size">Size</FieldLabel>
                                <Select
                                    items={sizes.map((size) => ({ label: size.name, value: size.id }))}
                                    disabled={loading}
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger id="billboardId" aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select a size" />

                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        {sizes.map((size) => (
                                            <SelectItem key={size.id} value={size.id}>
                                                {size.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}



                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="colorId"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="colors">Colors</FieldLabel>
                                <Select
                                    items={colors.map((color) => ({ label: color.name, value: color.id }))}
                                    disabled={loading}
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger id="billboardId" aria-invalid={fieldState.invalid}>
                                        <SelectValue placeholder="Select a color" />

                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        {colors.map((color) => (
                                            <SelectItem key={color.id} value={color.id}>
                                                {color.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}



                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="isFeatured"
                        render={({ field, fieldState }) => (
                            <Field orientation="horizontal" className="rounded-md border p-4">
                                <Checkbox
                                    id="isFeatured"
                                    disabled={loading}
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                                <FieldContent>
                                    <FieldLabel htmlFor="isFeatured">Featured</FieldLabel>
                                    <FieldDescription>
                                        This product will appear on the home page.
                                    </FieldDescription>
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                            </Field>
                        )}
                    />
                    <Controller control={form.control}
                        name="isArchived"
                        render={({ field, fieldState }) => (
                            <Field orientation="horizontal" className="rounded-md border p-4">
                                <Checkbox
                                    id="isArchived"
                                    disabled={loading}
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                                <FieldContent>
                                    <FieldLabel htmlFor="isArchived">Archived</FieldLabel>
                                    <FieldDescription>
                                        This product will not appear anywhere in the store.
                                    </FieldDescription>
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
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