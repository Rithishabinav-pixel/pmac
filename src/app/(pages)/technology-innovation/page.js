"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './technology.module.css'
import Image from 'next/image';


const accordionData = [
    {
        title:"Remote Shopfloor Visibility",
        content:"Monitor manufacturing activities and work progress from your office without being physically present at the plant."
    },
     {
        title:"Virtual Inspections & Audits",
        content:"Monitor manufacturing activities and work progress from your office without being physically present at the plant."
    },
     {
        title:"Real-Time Collaboration",
        content:"Monitor manufacturing activities and work progress from your office without being physically present at the plant."
    },
     {
        title:"Reduced Travel",
        content:"Monitor manufacturing activities and work progress from your office without being physically present at the plant."
    },
]

export default function page() {

      const [mobile,setMobile] = useState(false);
          const [activeAccordion,setActiveAccordion] = useState(0);
                  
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
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/tech-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/tech-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Lorem ipsum dolor amet consectetur.</h1>
    <p className='white'>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.</p>
</div>
    </div>
  </section>

  {/* manufacturing  */}
  <section className={`common_section ${style.manufacturing_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.image}>
            <Image src="/assets/images/manufacturing-img.png" width={520} height={629} alt=''/>
        </div>

        <div className={`top_heading left ${style.content}`}>
            <h2 className="common_heading">See Manufacturing From Anywhere</h2>
            <p>Our digitally integrated shop floor uses Augmented Reality and smart-glass technology to give customers greater visibility into ongoing manufacturing activities. From remote supervision and virtual inspections to audits and technical interactions, technology helps bring the shop floor closer to the customer.</p>
            <div className={style.accordionConatiner}>

                {accordionData.map((item,i)=>(
                    <div className={`${style.accordionItem} ${activeAccordion===i?style.active:""}`} key={i} onClick={()=>setActiveAccordion(i)}>
                        <h3 className='blue'>{item.title}</h3>
                        <div className={style.text}>
                            <p>{item.content}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    </div>
  </section>

{/* business section  */}
<section className={`common_section_inner blue_bg ${style.business_section}`}>
    <div className={`container ${style.container}`}>
<div className={`top_heading left ${style.content}`}>
<h2 className='common_heading white'>Bringing The <br className='desktop_break'/>Shopfloor Closer</h2>
<p className='white'>=With smart-glass technology and a digitally integrated manufacturing environment, we make it easier for customers to stay connected with work happening on the shop floor, wherever they are.</p>
</div>
<div className={style.image}>
    <Image src="/assets/images/vr-girl.png" width={608} height={569} alt=''/>
        <Image className={style.light} src="/assets/images/light.svg" width={520} height={450} alt=''/>

</div>
    </div>
</section>



    
    </>
  )
}
