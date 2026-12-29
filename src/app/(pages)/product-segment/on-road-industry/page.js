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
    title:"Precision That Keeps Fleets Moving",
    content:"Commercial vehicle applications require components manufactured to consistent dimensions and quality standards, often across repeat production volumes. PMAC brings machining experience and process discipline to the manufacture of components for on-road vehicles.",
    bgImage:"/assets/images/on-bg.webp",
    mobileImage:"/assets/images/on-bg.webp"
}

const specs = [
    {
        count: "50+ Years",
        text: "Engineering Experience"
    },
    {
        count: "2017–18",
        text: "First Daimler Export Order"
    },
    {
        count: "[XX]",
        text: "Component Weight Range"
    },
    {
        count: "[XX] μm",
        text: "Precision Capability"
    }, 
];

const mates = [
    { 
        text: "Cast Iron | Ductile Iron | Alloy Steel"
    }, 
];


const products = [
    {
        image:"/assets/images/on-road-1.png",
        productName:"Case Transmission",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-2.png",
        productName:"Centre Housing",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-3.png",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-4.png",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-5.png",
        productName:"Hydraulic Lift Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-6.png",
        productName:"Front Engine Support",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
    {
        image:"/assets/images/on-road-7.png",
        productName:"Engine Block",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-8.png",
        productName:"Engine Head",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-9.png",
        productName:"Multispeed Gearbox",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-10.png",
        productName:"Front Axle",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-11.png",
        productName:"Hydraulic Lift Cover",
        weight:"25 Kgs to 500 Kgs",
        material:"Cast Iron"
    },
     {
        image:"/assets/images/on-road-12.png",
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
                <h2 className='common_heading blue'>Engineered For Commercial Vehicle Performance</h2>
                <p>Commercial vehicle programmes depend on repeatable quality across every batch. We support commercial vehicle component manufacturers and automotive component manufacturers with precision-machined castings for engine, transmission and axle applications. Our first Daimler export order in 2017–18 marked an important step in supplying on-road components to global markets.</p>
                <h3 className="blue">Specifications</h3>
                <ProductStats specs={specs}/>
                <h3 className="blue">Materials</h3>
                <ProductStats specs={mates}/>
            </div>
            <div className={style.image}>
                <Image src="/assets/images/on-road-outline.svg" width={682} height={540} alt=''/>
            </div>
        </div>
    </section>




      {/* product  */}
    <section className={`common_section blue_bg ${style.products_section}`}>
        <div className={`${style.container} container section_container`}>
            <div className={`top_heading center`}>
                <h2 className='common_heading white'>Precision For Commercial Vehicle Components</h2>
                <p className='white'>As experienced automotive parts manufacturers, we machine critical vehicle components with the dimensional accuracy, repeatability and production consistency that high-volume on-road programmes require.</p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>
            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
