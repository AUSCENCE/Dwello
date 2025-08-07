import img from '../assets/Mask group.png'
import Vector from '../assets/Vector.svg'
import service from '../assets/service.svg'
import document from '../assets/document.svg'
import handshake from '../assets/handshake.svg'
import rooms from '../assets/rooms.svg'
import size from '../assets/size.svg'
import imag1 from '../assets/image (10) 2.png'
import { MapPin } from 'lucide-react'
const ShowMe = () =>{
    return(
        <>
            <div className="flex flex-row py-16 items-center space-x-5 ">
                <div className="w-1/2">
                    <img src={img} alt="" className=''  />
                </div>
                <div className="w-1/2 px-5  text-amber-950">
                    <h2 className='text-5xl text-amber-950 font-extrabold mb-5'>We Help You To Find Your Dream Home</h2>
                    <p className='text-xl font-semibold text-amber-950'>
                        From cozy cottages to luxurious estates, our dedicated team guides you through every step of the journey, ensuring your dream home becomes a reality
                    </p>
                    <div className='flex flex-row w-full space-x-9 py-3 mt-5'>
                        <div className='font-semibold w-1/3'>
                            <span className='font-bold text-5xl'>8K+</span><br/>
                            Houses Available
                        </div>

                        <div className='font-semibold w-1/3'>
                            <span className='font-bold text-5xl'>6K+</span><br/>
                        Houses Sold
                        </div>

                        <div className='font-semibold w-1/3'>
                            <span className='font-bold text-5xl'>2K+</span><br/>
                            Trusted Agents
                        </div>

                    </div>
                </div>                 
            </div>
            <div className='text-center mt-5 font-medium py-10'>
                <div className=''>
                    <h2 className='text-4xl text-amber-950 font-extrabold mb-5'>Why Choose Us</h2>
                    <p className='text-sm font-medium text-amber-950'> 
                        Elevating Your Home Buying Experience with Expertise, Integrity, <br /> and Unmatched Personalized Service
                    </p>
                </div>
            </div>
            <div className='flex flex-row space-x-9 font-medium p-4'>
                    <div 
                        className="card w-1/4 bg-base-100 card-md rounded-2xl"
                        style={{ backgroundColor:" #DDC7BB" }}
                    >
                            <div className="card-body">
                                <img src={Vector} className="w-16 h-16 p-3 rounded-sm" style={{ backgroundColor:" #FBF5F1" }}/>
                                <p className='text-sm'>
                                    <span className='font-bold text-left'> Expert Guidance</span><br />
                                   Benefit from our team's seasoned expertise for a smooth buying experience
                                </p>
                            </div>
                    </div>

                    <div 
                        className="card w-1/4  card-md  rounded-2xl"
                        style={{ backgroundColor:" #DDC7BB" }}
                    >
                            <div className="card-body">
                                <img src={service} className="w-16 h-16 p-3 rounded-sm" style={{ backgroundColor:" #FBF5F1" }} />
                                 <p className='text-sm'>
                                    <span className='font-bold text-left'> Transparent Process </span><br />
                                   Stay informed with our clear and honest approach to buying your home
                                </p> 
                            </div>
                    </div>

                    <div 
                        className="card w-1/4 bg-base-100 card-md rounded-2xl"
                        style={{ backgroundColor:" #DDC7BB" }}
                    >
                            <div className="card-body">
                                <img src={document} className="w-16 h-16 p-3 rounded-sm" style={{ backgroundColor:" #FBF5F1" }} />
                                <p className='text-sm'>
                                    <span className='font-bold text-left'> Personalized Service </span><br />
                                   Our services adapt to your unique needs, making your journey stress-free
                                </p>
                            </div>
                    </div>

                    <div 
                        className="card w-1/4 bg-base-100 card-md rounded-2xl"
                        style={{ backgroundColor:" #DDC7BB" }}
                    >
                            <div className="card-body">
                                <img src={handshake} className="w-16 h-16 p-3 rounded-sm" style={{ backgroundColor:" #FBF5F1" }} />
                                <p className='text-sm'>
                                    <span className='font-bold text-left'> Exceptional Support</span><br />
                                    Providing peace of mind with our responsive and attentive customer service
                                </p>
                            </div>
                    </div>

            </div>
            <div className='text-center mt-5 font-medium py-10'>
                <div className=''>
                    <h2 className='text-4xl text-amber-950 font-extrabold mb-5'>Our Popular Residences</h2>
                   
                </div>
            </div>
            <div className='flex flex-row space-x-9 font-medium p-4'>
                <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                    <figure>
                        <img
                        src={imag1}
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className=" text-sm card-title">
                         <MapPin className='w-5 h-5'/>   
                         San Francisco, California
                        </h2>                     
                        <div className='flex flex-row'>
                            <span className='pr-9 w-1/2'>
                                <img src={rooms} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                 4Rooms
                            </span>
                            <span className='w-1/2 text-end'> 
                                <img src={size} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                3,500 st
                            </span>
                        </div>
                        <div className='flex flex-row my-2 '>
                            <button className="btn btn-sm w-1/2 bg-amber-950 text-amber-50 px-3  rounded-md font-medium">
                                Sign Up
                            </button>
                            <span className='font-bold  w-1/2 py-1 text-right'>$2,500,000</span>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                    <figure>
                        <img
                        src={imag1}
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className=" text-sm card-title">
                         <MapPin className='w-5 h-5'/>   
                         San Francisco, California
                        </h2>                     
                        <div className='flex flex-row'>
                            <span className='pr-9 w-1/2'>
                                <img src={rooms} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                 4Rooms
                            </span>
                            <span className='w-1/2 text-end'> 
                                <img src={size} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                3,500 st
                            </span>
                        </div>
                        <div className='flex flex-row my-2 '>
                            <button className="btn btn-sm w-1/2 bg-amber-950 text-amber-50 px-3  rounded-md font-medium">
                                Sign Up
                            </button>
                            <span className='font-bold  w-1/2 py-1 text-right'>$2,500,000</span>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                    <figure>
                        <img
                        src={imag1}
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className=" text-sm card-title">
                         <MapPin className='w-5 h-5'/>   
                         San Francisco, California
                        </h2>                     
                        <div className='flex flex-row'>
                            <span className='w-1/2'>
                                <img src={rooms} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                 4Rooms
                            </span>
                            <span className='w-1/2 text-end'> 
                                <img src={size} alt="" className='inline bg-amber-50 w-5 h-5 rounded mx-1 '/>
                                3,500 st
                            </span>
                        </div>
                        <div className='flex flex-row my-2 '>
                            <button className="btn btn-sm w-1/2 bg-amber-950 text-amber-50 px-3  rounded-md font-medium">
                                Sign Up
                            </button>
                            <span className='font-bold  w-1/2 py-1 text-right'>$2,500,000</span>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}
export default ShowMe