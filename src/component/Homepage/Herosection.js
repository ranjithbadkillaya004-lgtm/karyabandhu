import React from 'react'
import { MdWork } from "react-icons/md";
import { IoMdPeople } from "react-icons/io";
import { HiBellAlert } from "react-icons/hi2";
import { AiFillSafetyCertificate } from "react-icons/ai";



function Herosection() {
  return (
    <div className='hero_container' id='about'>
        <div className='hero_box3'>
            <div className='sub_heading'>
                <p>Ecosystem of Reliability</p>
            </div>
            <div className='sub_text'>
                <p>Every feature is designed to ensure you get the best out of our platform,<br></br>
                 whether you're hiring or looking for work.</p>
            </div>
        </div>
        <div className='hero_box4'>
            <div className='hero_card'>
                <div className='hero_icon'><MdWork className='heroicons' /></div>
                <div className='Sub_heading1'>Find Jobs Easily</div>
                <div className='sub_text1'>
                    Advanced filters and <br></br> 
                    location-based <br></br>
                     matching help you find <br></br>
                     the perfect gig <br></br>
                      in seconds.
                </div>
            </div>
            <div className='hero_card'>
                <div className='hero_icon'><IoMdPeople className='heroicons' /></div>
                <div className='Sub_heading1'>Verified Employers</div>
                <div className='sub_text1'>
                    We vet every employer <br></br> 
                    on our platform to <br></br>
                     ensure your safetyd <br></br>
                     and payment<br></br>
                      and payment
                </div>
            </div>
            <div className='hero_card'>
                <div className='hero_icon'><HiBellAlert className='heroicons' /></div>
                <div className='Sub_heading1'>Instant Alerts</div>
                <div className='sub_text1'>
                    Never miss an <br></br> 
                    opportunity with real-
                    <br></br>time push notifications 
                    <br></br> for matched <br></br>
                    vacancies.
                </div>
            </div>
            <div className='hero_card'>
                <div className='hero_icon'><AiFillSafetyCertificate className='heroicons' /></div>
                <div className='Sub_heading1'>Safety First</div>
                <div className='sub_text1'>
                    Integrated insurance <br></br> 
                    and dispute resolution  <br></br>
                    tools to keep every  <br></br>
                    project risk-free.
                </div>
            </div>
        </div>
       
    </div>
  )
}

export default Herosection
