import { useContext } from "react";
import { AuthContext } from "../authproviders/AuthProvider";
import { Link, NavLink } from "react-router-dom";
import { Tooltip } from "react-tooltip";
import { GoHome } from "react-icons/go";
import { MdOutlineAddBox } from "react-icons/md";
import { IoLibraryOutline } from "react-icons/io5";
import { LiaSwatchbookSolid } from "react-icons/lia";

const NavBar = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogOut = () => {
        logOut()
            .then(() => {
                console.log("user logged out");
            })
            .catch(error => {
                console.error(error);
            })
    }

    const NavLinks = <>
        <NavLink to='/'><li className="text-xl md:text-black lg:text-black  text-black"><a><GoHome></GoHome> Home</a></li></NavLink>
        <NavLink to='/addBook'><li className="text-xl md:text-black lg:text-black  text-black"><a><MdOutlineAddBox></MdOutlineAddBox> Add Book</a></li></NavLink>
        <NavLink to='/allBooks'><li className="text-xl md:text-black lg:text-black  text-black"><a><IoLibraryOutline></IoLibraryOutline> All Books</a></li></NavLink>
        <NavLink to='/borrowedBooks'><li className="text-xl md:text-black lg:text-black  text-black"><a><LiaSwatchbookSolid></LiaSwatchbookSolid> Borrowed Books</a></li></NavLink>
    </>

    return (
        <div className="navbar lg:mb-[100px] mb-[150px] glass lg:px-[200px]">
            <Tooltip id="my-tooltip" />
            <div className="navbar-start text-black">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {NavLinks}
                    </ul>
                </div>
                <div className="flex items-center gap-4">
                    <img className="h-[40px]" src="https://i.ibb.co/NrkkvDm/favicon-32x32.png" alt="Khan Corporations Ltd." />
                    <a className="text-3xl text-black font-bold"><span className="text-orange-500">G</span>en <span className="text-orange-500">L</span>ibrary</a>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {NavLinks}
                </ul>
            </div>
            <div className="navbar-end flex gap-3">
                {
                    user ? <>
                        <a data-tooltip-id="my-tooltip" data-tooltip-content={user.displayName} className="cursor-pointer">
                            <img className="rounded-full w-10" alt="Tailwind CSS Navbar component" src={user.photoURL} />
                        </a>
                        <a onClick={handleLogOut} className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Log Out</a>
                    </>
                        : <>
                            <Link to='/login'>
                                <a className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Login/Register</a>
                            </Link>
                        </>
                }
            </div>
        </div>
    );
};

export default NavBar;