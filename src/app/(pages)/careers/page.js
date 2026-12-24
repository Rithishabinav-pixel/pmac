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
    title:"Career Growth",
    content:"Clear progression paths and continuous learning opportunities to help you build your skills and your career.",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Health & Wellness",
        content:"Comprehensive health insurance and wellness programmes that support you and your wellbeing.",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Team Culture",
        content:"A collaborative environment where ideas are shared, and regular team events bring people together.",
  },
  {
    icon:"/assets/images/exp1.svg",
    title:"Recognition",
        content:"Performance bonuses and employee recognition programmes that reward commitment and results.",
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
    <h1 className='common_heading white'>Build Your Career With Precision</h1>
    <p className='white'>At PMAC, we empower our people to grow, innovate and make a difference. Join a team of passionate engineers and innovators shaping the future of manufacturing, backed by more than five decades of engineering experience.</p>
    <Button link='#' classname="common_btn white_btn" text="Explore Openings" />
</div>
    </div>
  </section>

    {/* split section - content + image  */}
  <section className={`common_section ${style.split_section}`}>
    <div className={`container ${style.container}`}>
        <div className={`top_heading left ${style.content}`}>
            <h2 className='common_heading blue'>Where Engineering Talent Grows</h2>
            <p>Since 1974, PMAC has grown through the skill, dedication and curiosity of its people. Every component we deliver reflects the work of engineers, machinists, quality specialists and support teams who take pride in getting things right. We encourage every team member to perform to their potential, learn new skills and take on new challenges, in a supportive environment where everyone has an equal chance to learn, grow and advance.
</p>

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
        <h2 className='common_heading white'>Why Build Your Career At PMAC</h2>
        <p className='white'>We believe precision starts with people. That's why we invest in our team's growth, wellbeing and success, so everyone at PMAC can do their best work and build a rewarding career with us.</p>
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
                <h2 className='common_heading blue'>Current Openings</h2>
                <p>Explore opportunities across engineering, manufacturing, quality and more. If you are driven by precision and ready to grow with us, we'd like to hear from you.</p>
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
<h2 className='common_heading white'>Didn't Find The Right Role?</h2>
<p className='white'>We don't have any open positions right now, but we're always looking for talented people who share our passion for precision and engineering. Share your details and upload your resume using the form below, and our team will get in touch when a suitable opportunity comes up.</p>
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
