type Props {
    icon: string;
    content: string;
}
const CardSa = ({}:Props)=>{
    return(
        <>
            <div className="card w-full bg-base-100 card-md shadow-sm">
                <div className="card-body">
                    <img src="" className="p-4" />
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="justify-end card-actions">
                     <button className="btn btn-primary">Buy Now</button>
                    </div>
                </div>
            </div>
        </>
    )
}
export default CardSa