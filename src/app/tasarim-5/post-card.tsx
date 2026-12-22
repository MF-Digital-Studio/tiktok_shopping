import Link from "next/link";
import type { BlogPost } from "@/content/site";
import { sticker, stickerHover } from "./ui";

const tagColor: Record<string, string> = {
  "Marka rehberi": "bg-[#FE2C55]",
  "Creator rehberi": "bg-[#25F4EE]",
  "Canlı satış rehberi": "bg-[#FFFFFF]",
};

const tilt = ["-rotate-1", "rotate-1", "-rotate-2"];
const shadow = ["[--sh:#FE2C55]", "[--sh:#25F4EE]", "[--sh:#FFFFFF]"];

export function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <Link
      href={`/tasarim-5/blog/${post.slug}`}
      className={`${sticker} ${stickerHover} block bg-[#FFFFFF] p-5 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE] ${tilt[index % 3]} ${shadow[index % 3]}`}
    >
      <span
        className={`inline-block rounded-full border-2 border-[#010101] px-3 py-0.5 text-xs font-bold ${tagColor[post.tag] ?? "bg-[#FFFFFF]"}`}
      >
        {post.tag}
      </span>
      <h3 className="mt-3 text-lg leading-snug font-bold">{post.title}</h3>
      <p className="mt-2 text-sm">{post.text}</p>
      <span className="mt-4 inline-block text-sm font-bold underline decoration-[#FE2C55] decoration-4 underline-offset-4">
        Rehberi oku →
      </span>
    </Link>
  );
}
