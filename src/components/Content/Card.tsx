import { Heart, MessageSquare } from "lucide-react";
import type { CardType } from "../../data/data";

const Card = ({ post }: { post: CardType}) => {
  return (
    <div className="bg-white overflow-hidden shadow-md hover:shadow-lg transition-shadow font-medium max-w-50">
      {/* Image */}
      <div className="relative bg-gray-200">
        <img 
          src={`/img/${post.img}.png`} 
          alt={`Post ${post.id}`}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>


      <div className="p-3">
        <div className="flex items-center justify-between">
          <span className="text-[16px] font-medium">Today</span>
          <span>{post.date}</span>
        </div>

        <div className="flex items-center justify-between mb-2">

            <div className="flex items-center gap-1">
              <Heart size={16} className="text-gray-600" />
              <span className="text-sm font-medium">{post.likes}</span>
            </div>

           <div className="flex items-center gap-1">
              <Heart size={16} className="text-gray-600" />
              <span className="text-sm font-medium">{post.likes}</span>
            </div>

        </div>
        <div className="flex items-center justify-between mb-2">

            <div className="flex items-center gap-1">
              <MessageSquare size={16} className="text-gray-600" />
              <span className="text-sm font-medium">{post.comments}</span>
            </div>

            <div className="flex items-center gap-1">
              <MessageSquare size={16} className="text-gray-600" />
              <span className="text-sm font-medium">{post.comments}</span>
            </div>

        </div>

        <div className="flex justify-between mt-1 text-sm font-medium items-center">
          <span>Image upload</span>
           <span className=" text-xs">{post.date}</span>
        </div>

      </div>
    </div>
  );
};

export default Card