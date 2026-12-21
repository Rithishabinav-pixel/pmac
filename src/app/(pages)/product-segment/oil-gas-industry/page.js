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
    title:"Precision For Critical Energy Applications",
    content:"Oil and gas equipment operates in demanding conditions where dimensional accuracy, material integrity and documented quality are essential. PMAC brings machining experience and quality-control processes to critical energy-sector components.",
    bgImage:"/assets/images/agriculture-farm-bg.png",
    mobileImage:"/assets/images/agriculture-farm-bg.png"
}

const specs = [
    {
        count: "50+ Years",
        text: "Engineering Experience"
    },
    {
        count: "[XX]",
        text: "Component Weight Range"
    },
    {
        count: "CMM",
        text: "Verified Inspection"
    },
    {
        count: "Full",
        text: "Quality Documentation & Traceability"
    }, 
];

const mates = [
    { 
        text: "Cast Steel | Alloy Steel | Stainless Steel"
    }, 
];


const products = [
    {
        image:"/assets/images/case-transmission.png",
        productName:"Case Transmission",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/centre-housing.png",
        productName:"Centre Housing",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/multispeed-gearbox.png",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/front-axle.png",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/hydraulic-lift-cover.png",
        productName:"Hydraulic Lift Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/front-engine-support.png",
        productName:"Front Engine Support",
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
                <h2 className='common_heading blue'>Engineered For Pressure And Performance</h2>
                <p>Oil and gas applications require components that hold tight tolerances and perform reliably in demanding environments. We support oil and gas equipment manufacturers with precision-machined components such as valve bodies, pump housings and flanges, backed by CMM inspection and quality documentation that provide traceability from raw material to final delivery.</p>
                <h3 className="blue">Specifications</h3>
                <ProductStats specs={specs}/>
                <h3 className="blue">Materials</h3>
                <ProductStats specs={mates}/>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/truck.svg" width={682} height={540} alt=''/>
            </div>
        </div>
    </section>




      {/* product  */}
    <section className={`common_section blue_bg ${style.products_section}`}>
        <div className={`${style.container} container section_container`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading white'>Precision For Energy Sector Components</h2>
                <p className='white'>As experienced oil and gas parts manufacturers' machining partners, we produce critical components with the dimensional control, surface finish and documented quality that pressure-bearing applications demand.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>
            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
