import { Search, User } from "lucide-react";

const Navbar = () => {
    return (
        <>
            <div className=" text-amber-950 font-bold text-3xl" >
                <div className="navbar">
                    <div className="navbar-start">
                        <div className="dropdown">

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Item 1</a></li>
                            <li>
                            <a>Parent</a>
                            <ul className="p-2">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                            </li>
                            <li><a>Item 3</a></li>
                        </ul>
                        </div>
                        <a className="">
                            <h1 className=" border-2 w-3  border-r-0 border-b-0 border-l-0 py-2 border-amber-950">
                                <span className=" border-5 w-6 border-r-0 border-b-0 border-amber-950 my-0 py-0  ">
                                    D
                                </span>
                                wello
                            </h1>
                            
                        </a>
                    </div>
                    <div className="navbar-center hidden md:flex ">
                        <ul className="menu menu-horizontal px-1 text-base font-bold space-x-4">
                        <li>
                            <a>Home</a>
                        </li>

                        <li>
                            <a>Service</a>
                        </li>
                        <li>
                            <a>Agent</a>
                        </li>

                        <li>
                            <a>Contacte</a>
                        </li>
                        
                        </ul>
                    </div>
                    <div className="navbar-end space-x-4 text-lg font-bold">
                        <Search className="text-amber-950" />
                        <User className="text-amber-950" />
                        <a className=" bg-amber-950 text-amber-50  btn ">Sign Up</a>
                    </div>
                </div>

            </div>
        </>
    )

}
export default Navbar;