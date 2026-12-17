import React from 'react'
import style from './form.module.css'
import Image from 'next/image'

export default function CareerForm() {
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
        <label className={style.label}>Years of Experience</label>
        <input type='text' placeholder='Enter years of experience' required/>
    </div>

     <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>Qualification</label>
        <input type='text' placeholder='Enter your qualification' required/>
    </div>

    <div className={`${style.inputField} ${style.halfCont}`}>
        <label className={style.label}>Resume</label>
        <div className={style.uploadField}>
<input type='file' id='upload' hidden required/>
<label htmlFor='upload' className={style.fileInput}>
    <Image src="/assets/images/upload.svg" width={20} height={20} alt=''/> 
    <p>Choose a file</p>
</label>
        </div>
        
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
