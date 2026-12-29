"use client"

import React, { useEffect, useState } from 'react'
import '../../components/UI/innerpage.css'
import style from './sustainability.module.css'
import Image from 'next/image';
import Button from '@/app/components/Button';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const stats = [
    {
        count:"2.75 MW",
        text:"Green Energy"
    },
    {
        count:"750+ kW ",
        text:"solar at our Vayalur facility"
    },
    {
        count:"2+ MW",
        text:"Green Energy"
    },
    {
        count:"6 Lakh+",
        text:"Saplings planted across villages in Tamil Nadu."
    },
    {
        count:"10+",
        text:"People & Safety Initiatives"
    },
    {
        count:"10+",
        text:"Creating impact beyond our operation"
    },
]


const accordionData = [
    {
        title:"Supporting Education",
        content:"We support a school for children from underprivileged communities in Nandambakkam, Tamil Nadu. Our contribution has included essential learning infrastructure such as projectors, screens, tables and seating, along with ongoing support for maintenance and repairs.<br><b>Because a better learning environment can open the door to greater possibilities.</b>"
    },
     {
        title:"Growing Greener Communities",
        content:"Our environmental efforts extend beyond our operations. Through tree-planting initiatives across villages in Tamil Nadu, we have contributed to the planting of 6 lakh saplings, helping create greener surroundings and greater awareness of environmental responsibility.<br><b>Small beginnings can grow into something that lasts for generations.</b>"
    },
     {
        title:"Supporting Community Development",
        content:"We contribute to community-development initiatives supported by NGOs, Lions Clubs and Rotary Clubs, helping channel resources towards programmes that serve local communities.<br><b>For us, giving back is not simply an obligation. It is a responsibility we are proud to carry.</b>"
    },
     {
        title:"Partnering For A Greener Future",
        content:"We proudly support the Vanam India Foundation and its efforts towards tree planting, environmental awareness and sustainable living. Through this association, we continue to support initiatives that encourage greener communities and greater environmental consciousness.<br><b>Because a greener future grows through collective action.</b>"
    },
]

const ManufactureData = [
  {
 title:"Growing With Greater Environmental Awareness",
 content:"We continue to reduce our environmental footprint through green technologies and renewable energy initiatives. Our Vayalur facility uses 2.75 MW of green energy, including 750 kW of solar and 2 MW of wind power, supporting our journey towards more responsible manufacturing.",
 image:"/assets/images/growing.png"
  },
    {
 title:"Creating Safer Spaces For Our People",
 content:"Our people are at the heart of our growth. Through HSE awareness workshops, machinery and PPE training, weekly safety briefings and safety drills, we continue to strengthen safety awareness and responsible practices across our workplace.",
 image:"/assets/images/space.png"
  },
    {
 title:"Building A More Responsible Future",
 content:"As we grow our manufacturing capabilities, we continue to invest in technology, infrastructure and processes that support long-term, responsible growth. We believe progress is more meaningful when it creates value for our business, our people and the world around us.",
 image:"/assets/images/future.png"
  },

]


const PartnerData = [
  {
    icon:"/assets/images/safety.svg",
    title:"Safety First",
    content:"We conduct HSE awareness workshops, machinery and PPE training, weekly safety briefings and safety drills to strengthen safety awareness across our workplace."
  },
    {
    icon:"/assets/images/environment.svg",
    title:"Environmental Responsibility",
    content:"We continue to work towards reducing our carbon footprint and adopting greener practices, including renewable energy initiatives across our operations."
  },
    {
    icon:"/assets/images/quality.svg",
    title:"Responsible Quality",
    content:"We maintain quality control and documentation across the manufacturing journey, supporting consistent processes from raw-material acquisition through shipment and delivery."
  },
    {
    icon:"/assets/images/responsibility.svg",
    title:"Responsible Business Practices",
    content:"Please provide details of PMAC's governance, ethical business, compliance or responsible-supply-chain practices to complete this section."
  }, 
    {
    icon:"/assets/images/environment.svg",
    title:"Environmental Responsibility",
    content:"We continue to work towards reducing our carbon footprint and adopting greener practices, including renewable energy initiatives across our operations."
  },
    {
    icon:"/assets/images/quality.svg",
    title:"Responsible Quality",
    content:"We maintain quality control and documentation across the manufacturing journey, supporting consistent processes from raw-material acquisition through shipment and delivery."
  },
    
]


const strengthenData = [
    {
        icon:"/assets/images/iso-9001.svg",
        title:"ISO 9001",
        label:"Quality Management System",
        text:"Supporting consistent processes, quality control and continual improvement across our operations.",
        link:"#"
    },
       {
        icon:"/assets/images/iso-14001.svg",
        title:"ISO 14001",
        label:"Environmental Management System",
        text:"Supporting a structured approach to managing our environmental responsibilities and reducing our impact.",
        link:"#"
    },
       {
        icon:"/assets/images/iso-45001.svg",
        title:"ISO 45001",
        label:"Occupational Health & Safety Management System",
        text:"Supporting safer working conditions and a systematic approach to workplace health and safety.",
        link:"#"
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
  
  <section className={`${style.heroSection} heroSection`} style={{backgroundImage:!mobile?`url(/assets/images/sustainability-banner.png)`:''}}>
   {mobile && 
      <Image className={`${style.mobileBanner} mobile_banner`} src="/assets/images/sustainability-banner.png" width={1148} height={704} alt=''/>
      }
    <div className={`container ${style.container}`}>
     
<div className={`content top_heading left ${style.content} ${style.top_heading}`}>
    <h1 className='common_heading white'>Manufacturing Progress With Responsibility At Heart.</h1>
    <p className='white'>PMAC strives to make every step forward count, through responsible practices, environmental initiatives and contributions that extend beyond our operations.</p>
    <Button classname="common_btn white_btn" link="#" text="Talk To Our Team"/>
</div>
    </div>
  </section>



  {/* build section  */}
<section className={`common_section ${style.build_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`}>
            <h2 className='common_heading blue'>What We Build Should Leave A Positive Mark.</h2>
            <p>Growth means more when it creates value beyond the bottom line.</p>
            <p>For us, sustainability is about understanding the responsibility that comes with growth. It means being conscious of our environmental impact, creating a safer workplace and contributing to the communities around us.</p>
            <p>From renewable energy and carbon-conscious practices to safety initiatives and community development, PMAC continues to look for ways to make a meaningful difference. Because the future we build is shaped not only by what we manufacture, but by how responsibly we grow.</p>
        </div>

<Image className={style.globeImg} src="/assets/images/globe.svg" width={1074} height={362} alt=''/>

<div className={`top_heading center ${style.top_heading}`}>
            <h3 className='blue'>Making Our Responsibility Measurable.</h3>
      <p>The numbers behind our initiatives reflect the steps we are taking towards a more responsible, sustainable future.</p>
</div>

<div className={style.cards}>
    {stats.map((item,index)=>(
        <div className={style.card} key={index}>
            <h3 className='blue'>{item.count}</h3>
            <p>{item.text}</p>
        </div>
    ))}
</div>

    </div>
</section>


  {/* manufacturing  */}
  <section className={`common_section_inner black_bg ${style.manufacturing_section}`}>
    <div className={`container ${style.container}`}>

        <div className={`top_heading left ${style.content}`}>
            <h2 className="common_heading white">Creating Impact Beyond Manufacturing</h2>
            <p className='white'>Our responsibility does not end at the factory gate. PMAC believes in giving back to the communities around us, supporting meaningful causes and contributing to a greener future through initiatives that create value beyond what we manufacture.</p>
            <div className={style.accordionConatiner}>

                {accordionData.map((item,i)=>(
                    <div className={`${style.accordionItem} ${style.white} ${activeAccordion===i?style.active:""}`} key={i} onClick={()=>setActiveAccordion(i)}>
                        <h3 className='white'>{item.title}</h3>
                        <div className={style.text}>
                            <p className='white' dangerouslySetInnerHTML={{__html:item.content}}/>
                        </div>
                    </div>
                ))}

            </div>
        </div>

        <div className={style.image}>
            <Image src="/assets/images/impact.png" width={520} height={661} alt=''/>
        </div>

        
    </div>
  </section>


  {/* contribution  */}

{/* <section className={`common_section ${style.contribution_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`}>
            <h2 className='common_heading blue'>Our Contribution To The UN Sustainable Development Goals</h2>
            <p>Our initiatives have the potential to contribute to selected Sustainable Development Goals set by the United Nations, reflecting the areas where our efforts can create meaningful impact.</p>
        </div>

        <div className={style.cards}>
            {
                [...Array(4)].map((_,i)=>(
                    <Image key={i} className={style.card} src={`/assets/images/contribution${i+1}.png`} width={320} height={320} alt=''/>
                ))
            }
        </div>



    </div>
</section> */}


{/* manufacture section  */}
<section className={`common_section_inner blue_bg ${style.manufactureSection}`}>

 

<div className={`container section_container ${style.container}`}>
  <div className={`top_heading ${style.top_heading} left`}>
    <div className='left'>
<h2 className='common_heading white'>Responsibility Built Into The Way We Operate</h2>
<p className='white'>PMAC strongly believes responsible growth begins with the way we operate, from reducing our environmental impact and creating safer workplaces to building a more sustainable future through responsible manufacturing.</p>
    </div>
  </div>


  <div className={style.cards}>
{ManufactureData.map((item,index)=>(
<div className={`${style.card} ${ index % 3 === 0 ? style.first : index % 3 === 1 ? style.second : style.third }`} key={index}>
  {index % 3 === 2 && 
 <h3 className='common_heading'>{item.title}</h3> 
 }

<div className={style.content}>
  {index % 3 !== 2 && 
 <h3 className='common_heading'>{item.title}</h3> 
 }
 <p>{item.content}</p>

</div>

<div className={style.image}>
  <Image src={item.image} width={410} height={362} alt={item.title}/>
</div>

          
</div>
))}
  </div>


</div>



</section>



<section className={`common_section ${style.partnerSection}`}>

  <div className={`section_container ${style.container}`}>

<div className={`container`}>
  <div className={`top_heading ${style.top_heading} center`}>


<h2 className='common_heading blue'>Doing What Responsible Manufacturing Demands</h2>
<p>We believe responsibility begins with how we work, keeping our people safe, reducing our environmental impact and building conscious, disciplined practices into every stage of our operations.</p>
  <Button link="#" classname="common_btn blue_btn" text="Know More"/>
  </div>


</div>

<div className='padding_left_only'>
<Swiper
        modules={ [Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={4.9}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        // autoplay={false}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
           700: {
            slidesPerView: 2,
          },
       
          992: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView:4,
            spaceBetween: 30,
          },
           1600: {
            slidesPerView:4.9,
          },
        }}
        className={`${style.partnerSwiper} center_pagination padding_left_center_pagination`}
      >

{PartnerData.map((item,index)=>(
<SwiperSlide key={index} className={`${style.slide}`} >

<div className={style.image}> <Image src={item.icon} width={80} height={80} alt=''/> </div>

<div className={style.content}>
<h3 className='blue'>{item.title}</h3>         
<p>{item.content}</p>
</div>

          
        </SwiperSlide>
))}

      
      </Swiper>
</div>

  </div>

</section>


{/* strengthen section  */}
{/* <section className={`common_section_inner blue_bg ${style.strengthen_section}`}>
<div className={`container section_container ${style.container}`}>
    <div className={`top_heading center ${style.top_heading}`}>
        <h2 className='white common_heading'>Standards That Strengthen Responsible Operations</h2>
        <p className='white'>PMAC’s commitment to responsible manufacturing is supported by recognised management systems that guide how we approach quality, environmental responsibility and workplace safety.</p>
    </div>
    <div className={style.cards}>
        {strengthenData.map((item,index)=>(
            <div className={style.card} key={index}>
                <Image className={style.icon} src={item.icon} width={100} height={100} alt=''/>
                    <h3 className='blue'>{item.title}</h3>
                <div className={style.detail}>
                    <h4 className=''>{item.label}</h4>
                    <p>{item.text}</p>
                </div>
                <a href={item.link} className={`link link_blue ${style.download}`}> <Image src="/assets/images/download-icon.svg" width={24} height={24} alt=''/> Download</a>
    
            </div>
        ))}
    </div>

</div>
</section> */}


   </>
  )
}
