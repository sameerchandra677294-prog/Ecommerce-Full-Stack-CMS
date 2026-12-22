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

        const { label,imageUrl } = body;

        const {storeId} = await params;

        if(!userId){
            return new NextResponse('Unauthenticated', {status : 401})
        }

        if(!label){
            return new NextResponse('Label is required', {status: 400})
        }

        if(!imageUrl){
            return new NextResponse('Image URL is required', {status : 400})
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

        const billboard  = await prismadb.billboard.create({
            data :{
                label,
                imageUrl,
                storeId 
                
            }
        })

        return NextResponse.json(billboard)

    }catch(error){
        console.log('[BILLBOARDS_POST]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}

export  async function DELETE(
    req : Request,
    {params} : {params : Promise<{storeId : string}>}
){
    try{
        const {userId} = await auth();
        

        

        const {storeId} = await params;

        if(!userId){
            return new NextResponse('Unauthenticated', {status : 401})
        }

       

        if(!storeId){
            return new NextResponse('StoreId is required', {status : 400})
        }

        const store  = await prismadb.store.deleteMany({
            where :{
                id : storeId,
                userId
            }
        })

        return NextResponse.json(store)

    }catch(error){
        console.log('[STORE_DELETE]', error)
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


        const billboardS  = await prismadb.billboard.findMany({
           where: {
            storeId
           }
        })

        return NextResponse.json(billboardS)

    }catch(error){
        console.log('[BILLBOARDS_GET]', error)
        return new NextResponse('Internal error', {status : 500})
    }

    
}