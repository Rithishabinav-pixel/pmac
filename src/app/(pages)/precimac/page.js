"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './precimac.module.css'
import Image from 'next/image';
import Button from '@/app/components/Button';


const specs = [
    {
        count:"100%",
        text:"PMAC-Owned Subsidiary"
    },
    {
        count:"USA",
        text:"Houston-Based Operations"
    },
    {
        count:"VMI",
        text:"Vendor Managed Inventory"
    },
    {
        count:"Local",
        text:"Warehouse & Customer Support"
    },
]


const modelData = [
    {
        icon:"/assets/images/replenishment.svg",
        title:"PMAC Replenishment",
        content:"PMAC India supplies the required components to replenish inventory based on demand and internal orders."
    },
     {
        icon:"/assets/images/replenishment.svg",
        title:"PreciMac Coordination",
        content:"PreciMac coordinates orders, inventory and fulfilment requirements through its US operation."
    },
     {
        icon:"/assets/images/replenishment.svg",
        title:"US Warehousing",
        content:"Products are held at the US warehouse, helping support faster and more coordinated customer fulfilment."
    },
     {
        icon:"/assets/images/replenishment.svg",
        title:"Customer Requirement",
        content:"US customers place purchase orders and share their inventory requirements with PreciMac."
    },
     {
        icon:"/assets/images/replenishment.svg",
        title:"Customer Delivery",
        content:"Orders are dispatched from the US warehouse to customers based on their requirements."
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
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/precimac-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/precimac-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>PMAC Precision. Closer To You.</h1>
    <p className='white'>PreciMac Inc. brings PMAC’s manufacturing capabilities closer to customers in the USA, supporting Vendor Managed Inventory, local warehousing and coordinated supply for smoother, more responsive delivery.</p>
    <Button classname="common_btn white_btn" link="#" text="Talk To Our Team"/>
</div>
    </div>
  </section>


   {/* about  */}
    <section className={`common_section ${style.about_section}`}>
        <div className={`${style.container} container`}>
            <div className={style.content}>
                <h2 className='common_heading blue'>A Local Presence For Global Supply</h2>
                <p>PreciMac Inc. is PMAC’s 100% subsidiary in Houston, USA, established to strengthen customer support and supply operations in the US market. With local representation and warehousing, PreciMac connects US customers with PMAC’s manufacturing capabilities in India, helping simplify inventory management, order fulfilment and delivery coordination. The operation was established alongside PMAC’s Vendor Managed Inventory programme to create a more responsive supply model for customers. </p>
  
             <div className={style.specifications}>
                {specs && specs.map((item,i)=>(
                    <div className={style.card} key={i}>
                        <h4 className='blue'>{item.count}</h4>
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/precimac.png" width={520} height={584} alt=''/>
            </div>
        </div>
    </section>


    {/* model  */}
   <section className={`common_section_inner blue_bg no_padding_bottom ${style.model_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`}>
            <h2 className='common_heading white'>A Supply Model Built Around You</h2>
            <p className='white'>PreciMac’s Vendor Managed Inventory model connects the customer, US warehouse and PMAC India into one coordinated supply chain. Customer orders and inventory requirements are managed through PreciMac, while PMAC India supports replenishment to maintain product availability and smoother fulfilment. This model was established to support more responsive supply and delivery for customers in the USA.</p>
        </div>

<div className={style.arcContainer}>
    {modelData.map((item,i)=>(
        <div className={style.card} key={i}>
            {mobile && <div className={style.icon}> <Image src={item.icon} width={64} height={64} alt=''/> </div>}
            <h3 className='white'>{item.title}</h3>
            <p className='white'>{item.content}</p>
        </div>
    ))}

    {!mobile && <Image className={style.arc} src="/assets/images/arc.svg" width={772} height={506} alt=''/>}
        

</div>

    </div>
   </section>
   
   </>
  )
}
