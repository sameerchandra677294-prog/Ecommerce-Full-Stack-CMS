import prismadb from "@/lib/prismadb";
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export  async function POST(
    req : Request,
    {params} : {params : Promise<{storeId : string}>}
){
    try{
        const {userId} = await auth();
        const body = await req.json()

        const { name,price,categoryId,colorId,sizeId,images,isFeatured,isArchived } = body;

        const {storeId} = await params;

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



        if(!storeId){
            return new NextResponse('Store Id  is required', {status : 400})
        }

        const storeByuserId = await prismadb.store.findFirst({
            where : {
                id : storeId,
                userId
            }
        });

        if(!storeByuserId){
            return new NextResponse("Unauthorized", {status : 403})
        }

        const product  = await prismadb.product.create({
            data :{
                name,
                price,
                isFeatured,
                isArchived,
                categoryId,
                colorId,
                sizeId,
                storeId,
                image : {
                    createMany : {
                        data : [
                            ...images.map((image :{url : string})=> image)
                        ]
                    }
                }
            }
        })

        return NextResponse.json(product)

    }catch(error){
        console.log('[PRODUCTS_POST]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}

export  async function GET(
    req : Request,
    {params} : {params : Promise<{storeId : string}>}
){
    try{
       

        const {storeId} = await params;

        

        if(!storeId){
            return new NextResponse('Store Id  is required', {status : 400})
        }

        const {searchParams} = new URL(req.url);
        const categoryId = searchParams.get("categoryId") || undefined;
        const colorId = searchParams.get("colorId") || undefined;
        const sizeId = searchParams.get("sizeId") || undefined;
        const isFeatured = searchParams.get("isFeatured");


        const Products  = await prismadb.product.findMany({
           where: {
            storeId,
            colorId,
            categoryId,
            sizeId,
            isFeatured : isFeatured ? true : undefined,
            isArchived : false

           },
           include : {
            image : true,
            category : true,
            size : true,
            color : true,

           },
           orderBy : {
            createdAt : "desc"
           }
        })

        return NextResponse.json(Products)

    }catch(error){
        console.log('[PRODUCTS_GET]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}