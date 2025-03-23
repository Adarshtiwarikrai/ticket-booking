import SearchIcon from '@mui/icons-material/Search';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
const Hearder=()=>{
    return (
        <nav className="bg-transparent flex justify-between items-center fixed top-0 w-screen">
            <div className='pl-10 text-pretty'>MOVIES</div>
            <div className='w-[35%] relative flex justify-center items-center'>
            <SearchIcon className='absolute left-5'/>
            <input type='text' placeholder="search what you want" className="p-2 pl-10 m-2 w-full rounded-lg text-xs " />
            </div>
            <div className='flex gap-7 pr-10 '>
            <div className='flex flex-col text-xs'>
            <PermIdentityIcon />
            Login
            </div>
          <div className='flex flex-col text-xs'>
          <ShoppingCartIcon />
          Cart
          </div>
           </div>
        </nav>
    )
}
export default Hearder;