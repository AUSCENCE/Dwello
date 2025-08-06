import { CircleDollarSign, House, MapPin } from "lucide-react"

const Location = () => {
    return (
        <>
            <div 
                className=" flex flex-row justify-center gap-4 w-5xl mx-16 py-14 mb-3 rounded-2xl z-30 " 
                style={{
                    marginTop:"-5%",
                    backgroundColor:"#DDC7BB"
                }}

            >
               <div className="relative w-1/4">
                <input
                    type="text"
                    className="input text-lg h-12 px-3 pr-10 text-neutral-600 font-bold border-none shadow-xl rounded-xl w-full"
                    placeholder="Type"
                />
                <MapPin className="absolute inset-y-4 right-3 flex text-neutral-600 items-center pointer-events-none w-5 h-5"/>
               </div>
               <div className="relative w-1/4">
                <input
                    type="text"
                    className="input text-lg h-12 px-3 pr-10 text-neutral-600 font-bold border-none shadow-xl rounded-xl w-full"
                    placeholder="Location"
                />
                <House className="absolute inset-y-4 right-3 flex text-neutral-600 items-center pointer-events-none w-5 h-5"/>
               </div>
               <div className="relative w-1/4">
                <input
                    type="text"
                    className="input text-lg h-12 px-3 pr-10 text-neutral-600 font-bold border-none shadow-xl rounded-xl w-full"
                    placeholder="Price ranger"
                />
                <CircleDollarSign className="absolute inset-y-4 right-3 flex text-neutral-600 items-center pointer-events-none w-5 h-5"/>
               </div>

                <button className="bg-amber-950 text-amber-50 px-7 py-2 rounded-md font-medium">
                        Sign Up
                </button>
            </div>

        </>
    )

}
export default Location