import { Grip, TextQuote } from "lucide-react";
import { mockPosts } from "../../data/data";
import Card from "./Card";
import { useState } from "react";
import Card2 from "./Card2";

const Content = () => {
  const [isGallery, setIsGallery] = useState(false);
  return (
    <div className=' relative min-h-screen p-4 md:p-8 mt-16'>
      <div className='mx-auto  max-w-189'>
        <div className='flex gap-5 justify-end mb-6'>
          <span
            onClick={() => setIsGallery(true)}
            className={`button ${isGallery ? "text-blue-500" : ""}`}
          >
            <Grip />
          </span>

          <span
            onClick={() => setIsGallery(false)}
            className={`button ${!isGallery ? "text-blue-500" : ""}`}
          >
            <TextQuote />
          </span>
        </div>

        {isGallery ? (
          <div className='grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2'>
            {mockPosts.map((post) => (
              <Card key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className='min-h-screen'>
            <div className='max-w-189 mx-auto flex flex-col gap-2'>
              {mockPosts.map((post) => (
                <Card2 key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
        <button
          type='button'
          className='block px-6 py-1 border border-[#929292] text-[#929292] rounded-2xl mt-8 mx-auto'
        >
          LOAD MORE
        </button>
      </div>
      <img
        src='/Vector2.svg'
        alt='Vector2'
        className='absolute bottom-10 right-0'
      />
    </div>
  );
};

export default Content;
