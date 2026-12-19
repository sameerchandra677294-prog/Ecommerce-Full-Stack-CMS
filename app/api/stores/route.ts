import { NextResponse } from "next/server"
 import { auth } from "@clerk/nextjs/server"
import prismadb from "@/lib/prismadb";


export async function POST(req : Request){

    try{
        const { userId } = await auth();
        const body = req.json()

        const {name} =  await body;

        if(!userId){
            return new NextResponse("Unauthorized", {status: 401})
        }

        if (!name){
            return new NextResponse('Name is required', {status: 400})
        }

        const store = await prismadb.store.create({
            data:{
                name,
                userId
            }
        })

        return NextResponse.json(store);
    }catch(error){
        console.log('[STORES_ERROR]', error)
        return new NextResponse('Internal Error', {status: 500})
    }
}