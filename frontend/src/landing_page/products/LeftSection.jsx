import React from 'react';
function LeftSection({imageURL,productName,productDescription,tryDemo,learnMore,coin,googlePlay,appStore})

{
    return (

        // <div className='container mt-5 '>
        //     <div className='row' >
        //         <div className='col-7'>
        //             <img  src="media/kite.png" alt="kite.png" />
        //         </div>
        //         <div className='col-5  mt-5'>
        //             <h2>Kite</h2>
        //             <p className='fs-5 text-muted' >Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.</p>
        //             <a href=""style={{textDecoration: 'none'}}>Try Kite demo<i class="fa-solid fa-arrow-right"></i></a>
        //             <a href=""style={{textDecoration: 'none',marginLeft:'90px'}}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
        //             <br />
        //             <a href=""><img  src="media/appstoreBadge.svg" alt="QR Code" style={{ width: '30%',marginTop: '20px' }} /></a>
        //             <a href=""><img  src="media/googlePlayBadge.svg" alt="QR Code" style={{ width: '33%',marginTop: '20px', marginLeft:"8%" }} /></a>

        //         </div>
        //     </div>
            
        // </div>

        <div className='container my-5'>
             <div className='row 'style={{marginTop:'60px'}} >
                 <div className='col-1'></div>

                <div className='col-6  p-4 '>
                    <img  src={imageURL} />
                </div>
                <div className='col-4 my-5 p-5 text-muted'>
                    <h3 >{productName}</h3>
                    <p className=' fs-5 '>{productDescription}</p>
                    <div>
                       {tryDemo&&(
                         <a  style={{textDecoration: 'none'}} href={tryDemo}>Try Demo<i class="fa-solid fa-arrow-right"></i></a>
                       )}
                       {learnMore&&(
                       <a style={{textDecoration: 'none',marginLeft:'70px'}} href={learnMore}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
                       )}
                       {coin&&(
                        <a style={{textDecoration: 'none'}} href={coin}>Coin<i class="fa-solid fa-arrow-right"></i></a> 
                       )}
                    </div>
                
                    <div className='mt-3'>
                       <a  href={googlePlay}><img src="media/googlePlayBadge.svg"/></a>
                       <a style={{ marginLeft:"20px" }} href={appStore}><img src="media/appstoreBadge.svg"/></a>
                    </div>
                </div>
                <div className='col-1'></div>
             </div>
        </div>
    )
}

export default LeftSection;