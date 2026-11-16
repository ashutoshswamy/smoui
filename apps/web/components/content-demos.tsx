"use client";

import { useEffect, useState } from "react";
import { CommentThread, ProductCard, StatCard, type CommentItem, type ProductImage } from "@ashutoshswamy/smoui";

export function LiveStatCardDemo() {
  const [value, setValue] = useState(24);
  useEffect(() => {
    const timer = window.setInterval(() => setValue((n) => n + 1), 2500);
    return () => window.clearInterval(timer);
  }, []);
  return <StatCard label="Demo counter" value={value} suffix=" updates" />;
}

const initialComments: CommentItem[] = [
  { id: "one", author: "Alex", body: "This is sample discussion content. Replies hang off a thin rail under their parent.", time: "2h ago", likes: 3,
    replies: [
      { id: "two", author: "Sam", body: "Fold the replies away with the button below, or add one of your own.", time: "1h ago", likes: 1 },
      { id: "three", author: "Jo", body: "Cmd or Ctrl plus Enter posts from the box.", time: "40m ago" },
    ] },
  { id: "four", author: "Riley", body: "A second top-level comment, with no replies yet.", time: "Just now" },
];

function insertReply(items: CommentItem[], parentId: string, reply: CommentItem): CommentItem[] {
  return items.map((item) => item.id === parentId
    ? { ...item, replies: [...(item.replies ?? []), reply] }
    : { ...item, replies: item.replies ? insertReply(item.replies, parentId, reply) : undefined });
}

export function CommentThreadDemo() {
  const [comments, setComments] = useState(initialComments);
  return <CommentThread comments={comments} onLike={() => undefined} onReply={(parentId, body) => setComments((items) => insertReply(items, parentId, { id: crypto.randomUUID(), author: "You", body, time: "Just now" }))} />;
}

export function ProductCardDemo({ images }: { images: ProductImage[] }) {
  return <ProductCard name="Sample notebook" price="$24" compareAt="$30" badge="-20%" rating={4.5} reviews={128} description="Example product details. The picture follows your pointer; the arrow keys step through the set."
    images={images} onWishlist={() => undefined} onAction={() => new Promise((r) => setTimeout(r, 900))} actionLabel="Add to cart" />;
}
