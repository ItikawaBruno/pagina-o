'use server'
import prisma from "@/lib/db";

export async function getPosts(perPage:number, page:number){

    const count = await prisma.post.count()
    const posts = await prisma.post.findMany({
        take:perPage,
        skip:(page - 1) * perPage,
        orderBy:{
            id:'asc'
        }
    })

    return { count, posts }

}