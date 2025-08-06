import img from '../assets/hero.png';
const Find = () => {
    return (
        <>
            <div  className="flex flex-col-reverse md:flex-row justify-between items-center">
                <div >
                    <h1 className="text-5xl font-extrabold text-amber-950 mb-4">
                        Find Your Dream Home
                    </h1>
                    <p className="text-sm font-bold text-amber-950 mb-6">
                        Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision
                    </p>
                    <button className="bg-amber-950 text-amber-50 px-9 py-3 rounded-md font-medium">
                        Sign Up
                    </button>
                </div>
                <div className=''>
                    <img src={img}  alt=""  className="object-cover" />
                </div>
            </div>
        </>
    )
}
export default Find;