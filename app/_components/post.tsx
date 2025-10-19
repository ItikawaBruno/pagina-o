'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Post = ({ id, title, description }:{ id:number, title:string, description:string }) => {
    return(
        <div>
            <Card className="">
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <h1>{id}</h1>
                </CardContent>
            </Card>
        </div>
    );
}

export default Post