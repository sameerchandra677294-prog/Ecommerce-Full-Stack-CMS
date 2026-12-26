import prismadb from "@/lib/prismadb";

import ProductForm from "./components/product-form";

export default  async function ProductsPage({params}:{params : Promise<{productId: string, storeId : string}>}){

    const {productId, storeId} = await params;

    const product = await prismadb.product.findUnique({
        where : {
            id : productId
        },
        include: {
            image : true
        }
    });

    const categories = await prismadb.category.findMany({
        where : {
            storeId
        }
    })

    const sizes = await prismadb.size.findMany({
        where :{
            storeId
        }
    })

    const colors = await prismadb.color.findMany({
        where : {
            storeId
        }
    })

    
    return(
        <div className="flex-col">
            <div className="flex-1 space-y-4 p-8">
                <ProductForm 
                categories = {categories}
                sizes = {sizes}
                colors = {colors}
                initialData={product ? { ...product, price : product.price.toNumber(), images: product.image } : null}/>
            </div>
            
        </div>
    )
}