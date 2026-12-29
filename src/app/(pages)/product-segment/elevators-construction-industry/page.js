"use client"

import React, { useEffect, useState } from 'react'
import '../../../components/UI/innerpage.css'
import style from "../product-segment.module.css"
import Button from '@/app/components/Button';
import Image from 'next/image';
import ProductsGrid from '../ProductsGrid';
import ProductHero from '../ProductHero';
import ProductStats from '../ProductStats';


const heroContent = {
    title:"Precision For Systems That Move",
    content:"PMAC supports elevator and construction equipment applications with precision-machined components manufactured to customer specifications. Our focus is dimensional accuracy, consistent quality and dependable component fit.",
    bgImage:"/assets/images/elevators-bg.webp",
    mobileImage:"/assets/images/elevators-bg.webp"
}




const products = [
    {
        image:"/assets/images/elevator-1.png",
        productName:"NMX Body - KONE - Elevator",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/elevator-2.png",
        productName:"SGP Frame - Sicor - Elevators",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/elevator-3.png",
        productName:"RL Housing - Elevators",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/elevator-4.png",
        productName:"RL Cover - Elevators",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/elevator-5.png",
        productName:"Mr12 Gear Box - Sicor - Elevators",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    }, 
]

export default function page() {

      

  return (
    <>
    
        {/* hero section  */}

  <ProductHero heroContent={heroContent}/>

  {/* about  */}
    <section className={`common_section ${style.about_section}`}>
        <div className={`${style.container} container`}>
            <div className={style.content}>
                <h2 className='common_heading blue'>Where Every Dimension Matters.</h2>
                <p>Elevator and construction systems depend on components that require accuracy, consistency and reliable fit. PMAC brings engineering expertise, advanced machining and quality verification together to manufacture components around each customer’s requirements. Our capabilities support elevator components manufacturers, elevator machinery manufacturers and construction equipment businesses with consistent, repeatable precision across demanding production requirements.</p>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/elevator.svg" width={682} height={540} alt=''/>
            </div>
        </div>
    </section>








      {/* product  */}
    <section className={`common_section blue_bg ${style.products_section}`}>
        <div className={`${style.container} container section_container`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading white'>Precision For Critical Components</h2>
                <p className='white'>PMAC’s machining expertise supports complex components used across elevator and construction applications, with manufacturing focused on dimensional accuracy, consistency and reliable fit.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>


            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
