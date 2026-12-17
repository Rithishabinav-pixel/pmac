import React from 'react'
import style from './form.module.css'
import Image from 'next/image'

export default function ContactForm() {
  return (
   <div className={style.formContainer}>

<form id={style.form}>
    <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>First Name</label>
        <input type='text' placeholder='Enter your first name' required/>
    </div>

     <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>Email</label>
        <input type='email' placeholder='Enter your email address' required/>
    </div>

    <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>Phone Number</label>
        <input type='tel' placeholder='Enter your mobile' required/>
    </div>

 <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>Location</label>
        <input type='text' placeholder='Enter your location' required/>
    </div>

      <div className={`${style.inputField} ${style.fullCont}`}>
        <label className={style.label}>Message</label>
        <textarea placeholder='Enter your message here'/>
    </div>

    <button type='submit' className="common_btn blue_btn">Submit</button>

</form>
   </div>
  )
}
