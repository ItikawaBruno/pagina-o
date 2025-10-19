'use client'
import Post from "./_components/post";
import PageControl from "./_components/page-controls";
import { useEffect, useState, useTransition } from "react";
import { getPosts } from "@/action/get-post";
import { motion, AnimatePresence } from 'framer-motion'

type PostType = {
  id: number,
  title: string,
  content: string | null
}

const Page = () => {
  const perPage = 2;
  const [page, setPage] = useState(1)
  const [posts, setPosts] = useState<PostType[]>([])
  const [count, setCount] = useState(0)
  const [isPending, startTransition] = useTransition()

  const fetchPosts = async (pageNumber: number) => {
    const { count, posts } = await getPosts(perPage, pageNumber)
    setCount(count)
    setPosts(posts)
  }

  useEffect(() => {
    fetchPosts(page);
  }, [page])


  return (
    <div className="h-full">
      <header className="bg-gray-300 text-black font-bold py-4 px-3">Pagination</header>
      <main className="px-4">
        <h1 className="text-3xl font-extralight">Posts</h1>
        <AnimatePresence mode="wait">
          <motion.section
            key={page}
            className="grid grid-cols-4 px-5 py-2 mt-4 gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {posts.map((post) => (
              <Post key={post.id} id={post.id} title={post.title} description={post.content || ""} />
            ))}
          </motion.section>
        </AnimatePresence>
      </main>

      <div className="w-full bg-pink-50 flex text-center">
        <div className="fixed bottom-3 left-1/2">
          <PageControl count={count} perPage={perPage} page={page} setPage={(p: number) => startTransition(() => setPage(p))} />
        </div>
      </div>
      {
        isPending && (
          <div className="fixed inset-0 flex items-center justify-center bg-white/50 text-lg font-semibold">
            Loading...
          </div>
        )
      }
    </div>
  );
};

export default Page;
