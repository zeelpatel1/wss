import { useEffect,useState,useRef } from "react";


export function useWebSocket(url){
    const ws=useRef(null)
    const [message,setMessage]=useState([]);
    const [status,setStatus]=useState('disconnected')

    useEffect(()=>{
        ws.current=new WebSocket(url)

        ws.current.onopen=()=>setStatus('connected')
        ws.current.onclose=()=>setStatus('disconnected')

        ws.current.onmessage=(event)=>{
            const data=JSON.parse(event.data)
            setMessage((prev)=>[...prev,data])
        }

        return ()=>ws.current.close()
    },[url])

    const sendMessage=(msg)=>{
        if(ws.current.readyState===WebSocket.OPEN){
            
        }
    }

}