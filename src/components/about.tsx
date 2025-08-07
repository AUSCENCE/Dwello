import imag26  from "../assets/image(26).png";
import etoile from "../assets/Star 1.svg"
import profil from "../assets/image (35) 1.png"
const About = () =>{
    return (
        <>

            <div 
                className="px-16"
                style={{
                backgroundColor: '#FEF7F2',
                }}
                
            >
                <div className='text-center mt-5 font-medium py-10'>
                    <div className='pt-3'>
                        <h2 className='text-4xl text-amber-950 font-extrabold mb-5'>What People Say <br /> About Dwello</h2>
                    
                    </div>
                </div>
                <div className='flex flex-row space-x-9 font-medium p-4'>
                    <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                        <figure>
                            <img
                            src={imag26}
                            className="w-full"
                            alt="Shoes" />
                        </figure>
                        <div className="card-body">                     
                            <div className='flex flex-row text-sm'>
                                <div className='pr-9 w-2/3 font-bold flex flex-row items-center'>
                                    <div className="avatar ">
                                        <div className="w-10 rounded-full">
                                            <img src={profil} />
                                        </div>
                                    </div>
                                    <span className="px-3 ">
                                        Sarah Nguyen <br />
                                        <span className="text-sm font-normal ">San Francisco</span>

                                    </span>
                                    
                                </div>
                                <span className='w-1/3 text-end '> 
                                    <span className=" bg-amber-50 p-1 rounded">
                                        <img src={etoile} alt="" className='inline w-5 h-5 rounded mx-1 '/>
                                        3,500 st
                                    </span>
                                </span>
                            </div>
                            <p className='text-sm'>
                               Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.
                            </p>
                        </div>
                    </div>
                    <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                        <figure>
                            <img
                            src={imag26}
                            className="w-full"
                            alt="Shoes" />
                        </figure>
                        <div className="card-body">                     
                            <div className='flex flex-row text-sm'>
                                <div className='pr-9 w-2/3 font-bold flex flex-row items-center'>
                                    <div className="avatar ">
                                        <div className="w-10 rounded-full">
                                            <img src={profil} />
                                        </div>
                                    </div>
                                    <span className="px-3 ">
                                        Sarah Nguyen <br />
                                        <span className="text-sm font-normal ">San Francisco</span>

                                    </span>
                                    
                                </div>
                                <span className='w-1/3 text-end '> 
                                    <span className=" bg-amber-50 p-1 rounded">
                                        <img src={etoile} alt="" className='inline w-5 h-5 rounded mx-1 '/>
                                        3,500 st
                                    </span>
                                </span>
                            </div>
                            <p className='text-sm'>
                               Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.
                            </p>
                        </div>
                    </div>
                    <div className="card bg-base-100 w-1/3" style={{ backgroundColor:" #DDC7BB" }}>
                        <figure>
                            <img
                            src={imag26}
                            className="w-full"
                            alt="Shoes" />
                        </figure>
                        <div className="card-body">                     
                            <div className='flex flex-row text-sm'>
                                <div className='pr-9 w-2/3 font-bold flex flex-row items-center'>
                                    <div className="avatar ">
                                        <div className="w-10 rounded-full">
                                            <img src={profil} />
                                        </div>
                                    </div>
                                    <span className="px-3 ">
                                        Sarah Nguyen <br />
                                        <span className="text-sm font-normal ">San Francisco</span>

                                    </span>
                                    
                                </div>
                                <span className='w-1/3 text-end '> 
                                    <span className=" bg-amber-50 p-1 rounded">
                                        <img src={etoile} alt="" className='inline w-5 h-5 rounded mx-1 '/>
                                        3,500 st
                                    </span>
                                </span>
                            </div>
                            <p className='text-sm'>
                               Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.
                            </p>
                        </div>
                    </div>
                </div>

                        <div className="flex justify-center space-x-4 py-3 pb-10">
                            <div className="avatar avatar-placeholder ">
                                <div className="bg-neutral text-neutral-content w-12 text-2xl rounded-full">
                                    <span>&lt; </span>
                                </div>
                            </div>

                            <div className="avatar avatar-placeholder">
                                <div className="bg-neutral text-neutral-content w-12 text-2xl rounded-full">
                                    <span> &gt; </span>
                                </div>
                            </div> 
                            
                        </div>                
            </div>
            <div className="px-16 py-10">
                <div className='text-center mt-5 font-medium '>
                    <div className='pt-3'>
                        <h2 className='text-4xl text-amber-950 font-extrabold mb-5'>Do You Have Any Questions? <br /> Get Help From Us</h2>
                    
                    </div>
                </div>

            </div>

            
        </>
    )
}
export default About;