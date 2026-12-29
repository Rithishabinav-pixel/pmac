"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from "./awards.module.css"
import Button from '@/app/components/Button';
import Image from 'next/image';

const certifications = [
  {
    icon:"/assets/images/cert-icon.svg",
    number:"ISO 9001:2015",
    validity:"21 May 2025 – 20 May 2028",
    asset:"/assets/downloads/cert-1.pdf"
  },
  {
    icon:"/assets/images/cert-icon.svg",
    number:"ISO 14001:2015",
    validity:"21 May 2025 – 20 May 2028",
    asset:"/assets/downloads/cert-2.pdf"
  },
  {
    icon:"/assets/images/cert-icon.svg",
    number:"ISO 45001:2018",
    validity:"21 May 2025 – 20 May 2028",
    asset:"/assets/downloads/cert-3.pdf"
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
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/awards-bg.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/about-banner-mobile.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Quality Built Into Every Process</h1>
    <p className='white'>At PMAC, quality is a responsibility we carry through every stage of manufacturing, backed by experience, disciplined processes and internationally recognised standards.</p>    
</div>
    </div>
  </section>


{/* award  */}
  <section className={`common_section ${style.approach_section}`}>
    <div className={`container section_container ${style.container}`}>
      <div className={`top_heading ${style.top_heading}`}>
        <h2 className='common_heading blue'>Precision You Can Rely On</h2>
      </div>
      <div className={style.approach_container}>
        <div className={style.image}>
          <Image src="/assets/images/award.svg" width={388} height={421} alt=''/>
        </div>
        <div className={`top_heading left ${style.content} ${style.top_heading}`}>
<p>Quality at PMAC goes beyond the finished component. From sourcing raw materials to shipment and delivery, we maintain quality control, documentation and oversight across the manufacturing journey.</p>
<ul>
  <li><b>Quality From The Start</b><br/>Quality control begins with the acquisition of raw materials and continues through every stage of production.</li>
  <li><b>Process-Driven Quality</b><br/>Time-tested processes and structured controls help us maintain consistency, accuracy and reliability across our manufacturing operations.</li>
  <li><b>Measured & Verified</b><br/>Inspection and documentation help ensure that manufactured components meet required specifications and applicable industry standards.</li>
  <li><b>Safety & Environment</b><br/>Our EHS approach brings environmental protection and workplace safety into the way we operate.</li>
</ul>
        </div>
      </div>
    </div>
  </section>

  {/* certificate  */}

 <section className={`common_section blue_bg ${style.certificate_section}`}>
    <div className={`container section_container ${style.container}`}>
      <div className={`top_heading center ${style.top_heading}`}>
        <h2 className='common_heading white'>Certifications That Reflect Our Standards</h2>
        <p className='white'>Our certified management systems strengthen our approach to quality, environmental responsibility and occupational health and safety, supporting consistent and responsible operations.</p>
      </div>

      <div className={style.cards}>
        {certifications.map((item,i)=>(
 <div className={style.card} key={i}>

  <Image src={item.icon} className={style.icon} width={100} height={100} alt=''/>
  <h3>{item.number}</h3>
  <div className={style.validity}>
    <p className='blue'>Validity</p>
    <p className='blue'>{item.validity}</p>
    </div>

    <a href={item.asset} className='link link_blue'> <Image src="/assets/images/download-icon.svg" width={24} height={24} alt=''/> Download</a>

        </div>
        ))}
       
      </div>

    </div>
  </section>
  
  </>
  )
}
