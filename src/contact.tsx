import {useState} from "react";
import {Mail} from "lucide-react";
import type {Profile} from "./profile";

export default function Contact({copy,question}:{copy:Profile;question:string;onDone:()=>void}){
 const [message,setMessage]=useState(question);
 const subject=copy.brand+" · Portfolio question";
 const link="https://mail.google.com/mail/?"+new URLSearchParams({view:"cm",fs:"1",to:copy.chatEmail,su:subject,body:message});
 return <>
  <h2 id="dialog-title">{copy.contact}</h2>
  <p>{copy.contactIntro}</p>
  <div className="draft-form">
    <label>{copy.messageLabel}<textarea maxLength={1000} value={message} placeholder={copy.messageHint} onChange={event=>setMessage(event.target.value)}/></label>
    <a className="pill primary" href={link} target="_blank" rel="noreferrer"><Mail size={18}/>Open Gmail</a>
    <a className="pill outline" href={"mailto:"+copy.chatEmail+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message)}>Use my email app</a>
    <p className="privacy">Review and send your message in your email app.</p>
  </div>
 </>;
}
