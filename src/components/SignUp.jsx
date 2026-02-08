import React, { useState } from 'react'
import { useForm } from 'react-hook-form';

const SignUp = () => {

  const {register, handleSubmit, formState: {errors}} = useForm();


  function onSub({email, password}){
    console.log(email);
    console.log(password);
   
  }

  return (
    <div style={{maxWidth: 400, margin: "2r0em auto"}}>
        <h1>Sign up</h1>
        <form onSubmit={handleSubmit(onSub)}>
            <div style={{marginBottom: "1rem"}}>
                <label htmlFor="email" style={{paddingRight: "1rem"}}>Email</label>
                <input 
                    type="email" 
                    id="email" 
                    {...register("email", {required: "Email is required"})}
                    placeholder='yourmail@example.com' 
                />
                {errors.email && 
                    <p style={{color: "crimson"}}>{errors.email.message}</p>
                }
            </div>

            <div style={{marginBottom: "1rem"}}>
                <label htmlFor="password" style={{paddingRight: "1rem"}}>Password</label>
                <input 
                    type="password" 
                    id='password' 
                    {...register("password", {
                        required: "Password is reqiured",
                        minLength: { 
                            value: 4,
                            message: "Password must have at least 4 characters!!!!!"
                        },
                        maxLength: {
                            value: 12,
                            message: "Password should only contain at most 12 characters!!!!!!"
                        }
                    })}
                    placeholder='enter a strong password' 
                />
                {errors.password && <p style={{color: "red"}}>{errors.password.message}</p>}
            </div>

            <button type='submit'>Create account</button>

        </form>       
    </div>
  )
}

export default SignUp