import NavBar from "./NavBar/NavBar";

const Layout = () => {
  return (
    <header className='relative'>
      <img className="absolute w-[40%] min-w-130" src="/Vector1.svg"></img>
      <div className=' sticky z-50 flex items-center shadow-lg w-full h-43 bg-white/67  p-4'>
        <div className='ml-[23%] mr-[7%] max-w-120'>
          <img src='/Logo.svg' alt='logo' />
        </div>

        <div className=''>
          <NavBar />
        </div>
      </div>
    </header>
  );
};

export default Layout;
