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
    title:"Precision Built For Critical Compression",
    content:"Compressor performance depends on components manufactured to precise dimensions and consistent specifications. PMAC brings decades of machining experience and large-component manufacturing capability to demanding compressor applications.",
    bgImage:"/assets/images/agriculture-farm-bg.png",
    mobileImage:"/assets/images/agriculture-farm-bg.png"
}

const specs = [
    {
        count: "100–15,000 kg",
        text: "Component Weight Range"
    },
    {
        count: "3",
        text: "Material Categories"
    },
    {
        count: "50+ Years",
        text: "Engineering Experience"
    },
    {
        count: "2017–18",
        text: "Compressor Segment Experience"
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
                <h2 className='common_heading blue'>Engineering For Demanding Compressor Applications</h2>
                <p>We support compressor manufacturers and industrial equipment makers with precision-machined components designed around demanding application requirements. From large compressor components to critical crankcases and cylinders, our focus remains on dimensional accuracy, consistency and reliable integration. With capabilities spanning components from 100 kg to 15,000 kg, we bring the scale and manufacturing discipline required for demanding compressor applications.</p>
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
                <h2 className='common_heading white'>Precision For Compressor Components</h2>
                <p className='white'>As experienced compressor parts manufacturers, we machine critical components such as crankcases and cylinders, with the dimensional control and manufacturing consistency required for reliable compressor assembly and performance. </p>
           <Button link="#" classname={`common_btn white_btn`} text={`Enquire Now`}/>
            </div>


            <ProductsGrid products={products}/>
           
        </div>
    </section>



    </>
  )
}
