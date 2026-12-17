"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './careers.module.css'
import Button from '@/app/components/Button';
import Image from 'next/image';
import CareerForm from '@/app/components/UI/Forms/CareerForm';

const expCards = [
  {
    icon:"/assets/images/exp1.svg",
    title:"Lorem ipsum dolor sit amet consectetur",
    content:"Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Lorem ipsum dolor sit amet consectetur",
        content:"Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Lorem ipsum dolor sit amet consectetur",
        content:"Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Lorem ipsum dolor sit amet consectetur",
        content:"Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed",
  },
  
]

const jobs=[
    {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },
     {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },
     {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },
     {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },
     {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },
     {
        title:"Sales Executive",
        description:"Lorem ipsum dolor sit amet consectetur. Pretium eget nisi arcu volutpat. Ultricies tortor",
        location:"Chennai",
        type:"Full-time",
        link:"/"
    },

]

export default function page() {

     const [mobile,setMobile] = useState(false);
          
               useEffect(()=>{
              
                  const checkDevice = () =>{
                    setMobile(window.innerWidth<1200);
                  }
              
                  checkDevice();
                  window.addEventListener("resize",checkDevice);
              
                  return(()=>{
                  window.removeEventListener("resize",checkDevice);
                
                  })
              
                 
              
                },[])

  return (
    <>
       {/* hero section  */}
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/career-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/career-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Lorem ipsum dolor amet consectetur.</h1>
    <p className='white'>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.</p>
    <Button link='#' classname="common_btn white_btn" text="Explore Opportunities" />
</div>
    </div>
  </section>

    {/* split section - content + image  */}
  <section className={`common_section ${style.split_section}`}>
    <div className={`container ${style.container}`}>
        <div className={`top_heading left ${style.content}`}>
            <h2 className='common_heading blue'>Life @ PMAC</h2>
            <p>Lorem ipsum dolor sit amet consectetur. Malesuada integer morbi ullamcorper quam quis lacus risus. Cursus condimentum diam condimentum dignissim ac aliquam cursus. Pellentesque adipiscing pretium elit arcu viverra at varius in augue. Ac facilisis pharetra risus vulputate eget quis nisl. Molestie suscipit commodo dolor ultrices. Et elementum tortor feugiat arcu congue. Purus blandit nibh consequat ut. Semper sagittis purus amet vulputate at tristique ullamcorper. In purus pretium at risus morbi ut interdum. Quis nibh auctor tempus adipiscing.</p>

        </div>
        <div className={style.image}>
            <Image src="/assets/images/designed-img.png" width={520} height={536} alt=""/>
        </div>
    </div>
  </section>

    {/* experience  */}
  <section className={`common_section_inner black_bg ${style.experience_section}`}>
    <div className={`container section_container ${style.container}`}>
      <div className={`top_heading center ${style.top_heading}`}>
        <h2 className='common_heading white'>Lorem ipsum dolor sit amet consectetur.</h2>
        <p className='white'>Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed nam bibendum. Sit lorem nulla amet non arcu posuere feugiat quis praesent.</p>
      </div>
      <div className={style.cards}>
{expCards.map((item,i)=>(
  <div className={style.card} key={i}>
    <Image className={style.icon} src={item.icon} width={80} height={80} alt=''/>
    <h3 className='blue'>{item.title}</h3>
    <p>{item.content}</p>
  </div>
))}
      </div>
    </div>
  </section>


  {/* jobs  */}
    <section className={`common_section ${style.jobs_section}`}>
        <div className={`container section_container ${style.container}`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading blue'>Lorem ipsum dolor sit amet consectetur.</h2>
                <p>Lorem ipsum dolor sit amet consectetur. Pellentesque sodales neque ipsum orci a. Mi metus urna scelerisque aenean. Neque urna morbi ultrices erat. Sit elementum nunc sed tempor ac</p>
            </div>

<div className={style.cards}>
    {jobs.map((item,i)=>(
 <div className={style.card} key={i}>
        <h3 className={`blue ${style.jobTitle}`}>{item.title}</h3>
        <p className={style.jobDesc}>{item.description}</p>
        <div className={style.tags}>
            <span className={`${style.tag} ${style.location}`}>{item.location}</span>
            <span className={`${style.tag} ${style.type}`}>{item.type}</span>
        </div>
        <Button classname="common_btn blue_btn" text="Apply Now" link={item.link}/>
    </div>
    ))}
   
</div>

        </div>
    </section>


    {/* business section  */}
<section className={`common_section blue_bg ${style.business_section}`}>
    <div className={`container ${style.container}`}>
<div className={`top_heading left ${style.content}`}>
<h2 className='common_heading white'>Lorem ipsum dolor consectetur.</h2>
<p className='white'>Lorem ipsum dolor sit amet consectetur. Mauris eu sed sed nam bibendum.</p>
<div className={style.image}>
    <Image src="/assets/images/jobs-img.png" width={719} height={636} alt=''/>
        <Image className={style.light} src="/assets/images/light.svg" width={520} height={450} alt=''/>

</div>
</div>

<div className={style.formArea}>
    <CareerForm/>
</div>

    </div>
</section>

    
    </>
  )
}
