import prismadb from "@/lib/prismadb";
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export  async function PATCH(
    req : Request,
    {params} : {params : Promise<{storeId : string , productId : string}>}
){
    try{
        const {userId} = await auth();
        const body = await req.json()

        const { name,price,categoryId,colorId,sizeId,images,isFeatured,isArchived } = body;

        const {storeId, productId} = await params;

        if(!userId){
            return new NextResponse('Unauthenticated', {status : 401})
        }

        if(!name){
            return new NextResponse('Name is required', {status: 400})
        }

        if(!images || !images.length){
            return new NextResponse('Images are required', {status : 400})
        }

        if(!price){
            return new NextResponse('Price is required', {status : 400})
        }
        
        if(!sizeId){
            return new NextResponse('SizeId is required', {status : 400})
        }

        if(!colorId){
            return new NextResponse('ColorId is required', {status : 400})
        }

        if(!categoryId){
            return new NextResponse('CategoryId is required', {status : 400})
        }



        if(!productId){
            return new NextResponse('ProductId is required', {status : 400})
        }

        const StoreByUserId = await prismadb.store.findFirst({
            where :{
                id : storeId,
                userId

            }
        });

        if(!StoreByUserId){
            return new NextResponse('Unauthorized',{status : 403})
        }

         await prismadb.product.update({
            where :{
                id : productId, storeId
                
            },
            data : {
                name,
                price,
                categoryId,
                colorId,
                sizeId,
                image : {
                    deleteMany : {}
                },
                isFeatured,
                isArchived
            }
        });

        const product = await prismadb.product.update({
            where : {
                id : productId,storeId
            },
            data : {
                image : {
                    createMany : {
                        data : [
                            ...images.map((image : {url : string})=>image)
                        ]
                    }
                }
            }
        })

        return NextResponse.json(product)

    }catch(error){
        console.log('[PRODUCT_PATCH]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}

export  async function DELETE(
    req : Request,
    {params} : {params : Promise<{ productId : string, storeId : string}>}
){
    try{
        const {userId} = await auth();
        

        

        const {storeId, productId} = await params;

        if(!userId){
            return new NextResponse('Unauthenticated', {status : 401})
        }

       

        if(!productId){
            return new NextResponse('productId is required', {status : 400})
        }

        const storeById = await prismadb.store.findFirst({
            where : {
                id : storeId,
                userId
            }
        });

        if(!storeById){
            return new NextResponse("Unauthorized" , {status : 403})
        }

        const product  = await prismadb.product.deleteMany({
            where :{
                id : productId, storeId
                
            }
        })

        return NextResponse.json(product)

    }catch(error){
        console.log('[PRODUCT_DELETE]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}

export  async function GET(
    req : Request,
    {params} : {params : Promise<{ productId : string, }>}
){
    try{
        
    
        const { productId} = await params;

    
        if(!productId){
            return new NextResponse('ProductId is required', {status : 400})
        }

        
        

        const Products  = await prismadb.product.findUnique({
            where :{
                id : productId
                
            },
            include : {
                image : true,
                category : true,
                size : true,
                color : true
            }
        })

        return NextResponse.json(Products)

    }catch(error){
        console.log('[PRODUCT_GET]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}