import React from 'react'
import styled from 'styled-components'

function PosterTemp2({name, id, croppedImage}) {
    return (
        <Wrapper id='poster-preview' className='d-flex flex-column justify-content-between'>
            <div className="tempBody d-flex flex-column align-items-center justify-content-between">
                <img src="/Images/imc_logo.png" alt="imc_logo" className='imcLogo1' />
                <img src="/Images/day_logo_nsr.png" alt="doc_day_logo" className='evntLogo' />
                <p className="quoteText text-center text-white"> While the journey seems long and hard at the beginning with perseverance and dedication the rewards at the end last a lifetime. </p>

                <div className='profileSec d-flex flex-column justify-content-center align-items-center'>
                    <div className="prfl_photo mb-4">
                        {/* <img src="/Images/profile_photo_1_dummy.png" alt="profile_photo" /> */}
                        <img src={ croppedImage ? croppedImage : "/Images/profile_photo_2_dummy.jpg" } alt="profile_photo" />
                    </div>
                    <h2 className="usr_name mb-1"> { name ? name : "Doctor's Name" } </h2>
                    {/* <p className="usr_id text-center text-white small"> ID No: { id ? id : "123456" } </p> */}
                </div>

                <img src="/Images/imcLogo2.png" alt="imc_logo_full" className='imcLogo2' />
            </div>
            
            <div className="ftr bg-white w-100 p-2">
                <p className="text-center mb-0 small"> InfocusRx. © All Rights Reserved 2025 </p>
            </div>
        </Wrapper>
    )
}

export default PosterTemp2;

const Wrapper = styled.div`
position: relative;
width: 100%;
height: 100%;
background: linear-gradient(to bottom, #D91A62 0%, #E68827 100%);

.tempBody{
    padding: 25px;
    height: 100%;
    .imcLogo1{ width: 65px; }
    .evntLogo{ width: 120px; }
    .imcLogo2{ width: 220px; }
    .quoteText{
        font-size: 13px;
        line-height: 1.2rem;
        font-weight: 400;
    }
    .profileSec{
        .prfl_photo{
            width: 170px;
            height: 170px;
            position: relative;
            z-index: 0;
            img{
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 6px;
            }
            &::before{
                content: "";
                width: calc(100% + 12px);
                height: calc(100% + 12px);
                background: linear-gradient(to bottom right, #D91A62, #E68827, #DEE012);
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                border-radius: 8px;
                z-index: -1;
            }
        }
        .usr_name{
            font-size: 18px;
            text-align: center;
            font-weight: 700;
            color: white;
        }
    }
}


.ftr{}
`