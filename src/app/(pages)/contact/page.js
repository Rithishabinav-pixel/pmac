"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './contact.module.css'
import Image from 'next/image';
import ContactForm from '@/app/components/UI/Forms/ContactForm';

const socialLinks = [
    {
        icon:"/assets/images/c-fb.svg",
        link:"#"
    },
     {
        icon:"/assets/images/c-x.svg",
        link:"#"
    },
     {
        icon:"/assets/images/c-insta.svg",
        link:"#"
    },
     {
        icon:"/assets/images/c-linkedin.svg",
        link:"#"
    },
]


const maps = [
    {
        label:"Corporate Office",
        address:"No.25 & 26, Mount Poonamallee Road, Nandambakkam, Chennai - 600089",
        link:"pb=!1m18!1m12!1m3!1d3887.3049945150597!2d80.18809517507722!3d13.01623948730322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267347eb3cb71%3A0x23a4aba877f6ea29!2sPrecision%20Machine%20%26%20Auto%20Components!5e0!3m2!1sen!2sin!4v1793256906936!5m2!1sen!2sin"
    },
    {
        label:"Factory",
        address:"B70/2, Sipcot Industrial Park, Irungattukottai, Sriperumpudur, Chennai - 602105",
        link:"pb=!1m18!1m12!1m3!1d3889.1105965145894!2d79.9152416!3d12.9006094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52edf71fcb69c1%3A0x66066314f5bc23f5!2sb70%20g14%2C%20Sipcot%20Industrial%20Park%2C%20H16%2F2%2C%20Sipcot%20Industrial%20Park%2C%20Chennai%2C%20Vadagal%2C%20Tamil%20Nadu%20631604!5e0!3m2!1sen!2sin!4v1793257627902!5m2!1sen!2sin"
    }
]


export default function page() {


      const [mobile,setMobile] = useState(false);
      const [activeMap,setActiveMap] = useState(0);
              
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
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/contact-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/contact-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Let's Build Precision Together</h1>
    <p className='white'>Whether you have a component requirement, a drawing to discuss or a question about our capabilities, our team is ready to help. Get in touch, and let's find the right manufacturing solution for your needs.</p>
</div>
    </div>
  </section>

  {/* contact section  */}
<section className={`common_section ${style.contact_section}`}>
    <div className={`container ${style.container}`}>
        <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading blue'>Get In Touch With Our Team</h2>
            <p>Reach out to discuss your requirements, request a quote or learn more about how PMAC can support your business. Share your drawing or specification, and our team will work with you to understand the application and recommend the right approach.</p>

<div className={style.actions}>
    <Image src="/assets/images/sms.svg" width={32} height={32} alt=''/>
    <p>Email :</p>
    <a href='mailto:marketing@pmacindia.com'>marketing@pmacindia.com</a>
</div>

<div className={style.actions}>
    <Image src="/assets/images/c-call.svg" width={32} height={32} alt=''/>
    <p>Phone :</p>
    <div className="">
        <a href='tel:044-22325138'>044-22325138</a>, <a href='tel:044-22325566' style={{marginLeft:"5px"}}> 044-22325566</a>
    </div>
</div>

<div className={style.actions}>
    <Image src="/assets/images/c-location.svg" width={32} height={32} alt=''/>
        <a target='_blank' href='https://maps.app.goo.gl/YrGZ2BxuWaSZJMnr8'>B70/2, Sipcot Industrial Park,<br/>Irungattukottai, Sriperumpudur,<br/>Chennai - 602105</a>
</div>

<ul className={style.socialLinks}>
    {socialLinks.map((item,i)=>(
        <li key={i}> <a href='#'> <Image src={item.icon} width={24} height={24} alt=''/> </a> </li>
    ))}
</ul>

        </div>

        <div className={style.formArea}>
            <ContactForm/>
        </div>
    </div>
</section>


<section className={`common_section no_padding_top ${style.map_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.map}>
          
            <iframe src={`https://www.google.com/maps/embed?${maps[activeMap].link}`} height="600"  allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
        
          <div className={style.cards}>
            {maps.map((item,i)=>(
                <div className={`${style.card} ${activeMap===i?style.active:""}`} key={i} onClick={()=>setActiveMap(i)}>
                  <h3 className=''>{item.label}</h3>
                  <p className=''>{item.address}</p>
                </div>
            ))}
            </div>
            
        </div>
    </div>
</section>


   </>
  )
}
