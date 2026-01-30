import { useState } from "react";
import { signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../firebase';

export default function Login (){
const [email , setEmail] = useState('');
const [password , setPassword] = useState('');

const handleLogin = (e)=>{
 e.preventDefault();
signInWithEmailAndPassword(auth , email , password)
.then(()=>{
  alert('Login Successfully!');
})
.catch((err)=>{
 alert(err.message);
})
}
  return(
    <>
    <form onSubmit={handleLogin}>
  <h1>Login Page</h1>

  <input type="email" placeholder="Email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>

<input type="password" placeholder="Password" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>

<button type="submit">Login</button>
    </form>
    </>
  )
}
