import { Heart, MessageSquare } from "lucide-react";
import { type CardType } from "../../data/data";

const Card2 = ({ post }: { post: CardType }) => {
  return (
    <div className='flex items-center shadow-md h-21.5'>
      <div className='h-full'>
        <img
          src={`/img/${post.img}.png`}
          alt={`Post ${post.id}`}
          className='h-full w-full object-cover'
        />
      </div>

      {/* Info Grid */}
      <div className='p-4 flex justify-between w-full items-center'>
        {/* Today */}
        <div className='flex flex-col gap-2'>
          <span className='font-medium'>Today</span>
          <div className='flex items-center gap-5 font-medium'>
            <div className='flex items-center gap-1'>
              <Heart size={14} className='' />
              <span>{post.likes}</span>
            </div>
            <div className='flex items-center gap-1'>
              <MessageSquare size={14} className='' />
              <span>{post.comments}</span>
            </div>
          </div>
        </div>

        
        <div className="flex flex-col gap-2 font-medium">
          <span>{post.date}</span>
          <div className='flex items-center gap-5 '>
            <div className='flex items-center gap-1'>
              <Heart size={14} className='' />
              <span>{post.likes}</span>
            </div>
            <div className='flex items-center gap-1'>
              <MessageSquare size={14} className='' />
              <span>{post.comments}</span>
            </div>
          </div>
        </div>
        
        
        <div className="flex-col flex gap-2 font-medium">
          <div className="">Image upload</div>
          <div className="">{post.date}</div>
        </div>
      </div>
    </div>
  );
};

export default Card2;
