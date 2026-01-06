
import Data from "../Data/Data";

const NavBar = () => {
  return (
    <nav className='flex items-center'>
      
      <div className='flex gap-3 flex-col justify-between'>
        <div className='flex gap-4 items-center'>
          <span className='font-montserrat font-medium text-2xl'>
            monblanproject
          </span>
          <span className=' text-[#3D8EDA] px-3 py-1 border-[#3D8EDA] border-2 rounded-sm'>
            Start on 17-02-2016
          </span>
        </div>
        <div className='flex gap-6'>
          <span>
            <span className='font-bold'>870</span> posts
          </span>

          <span>
            <span className='font-bold'>11,787</span> followers
          </span>
        
          <span>
            <span className='font-bold'>112</span> following
          </span>
        </div>
        <div className='flex items-center'>
            <span className="font-medium mr-3 text-lg">Data</span>
            <Data />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
