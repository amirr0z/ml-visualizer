"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DataPoint } from "@/lib/datasets/generateDataset";
import { forward, init } from "@/lib/neural-network/math";
import { trainOne } from "@/lib/neural-network/training";
import type { Activation, Frame, NetworkStats, TrainingPoint } from "@/lib/neural-network/types";
export function useNeuralNetwork(points:DataPoint[],learningRate:number,epochs:number,seed:number){
 const [activation,setActivation]=useState<Activation>("tanh"),[sizes,setSizes]=useState([4,3]),[arch,setArch]=useState(0),[history,setHistory]=useState<Frame[]>([]),[step,setStep]=useState(0),[playing,setPlaying]=useState(false),[error,setError]=useState("");
 const framesRef=useRef<Frame[]>([]),stepRef=useRef(0),trainRef=useRef<()=>void>(()=>{});
 const labels=useMemo(()=>[...new Set(points.map(p=>p.label))].sort((a,b)=>a-b),[points]),positive=labels[labels.length-1]??1;
 const stats=useMemo<NetworkStats>(()=>{const mx=points.reduce((s,p)=>s+p.x,0)/Math.max(1,points.length),my=points.reduce((s,p)=>s+p.y,0)/Math.max(1,points.length);return{mx,my,sx:Math.sqrt(points.reduce((s,p)=>s+(p.x-mx)**2,0)/Math.max(1,points.length))||1,sy:Math.sqrt(points.reduce((s,p)=>s+(p.y-my)**2,0)/Math.max(1,points.length))||1};},[points]);
 const data=useMemo<TrainingPoint[]>(()=>points.map(p=>({x:(p.x-stats.mx)/stats.sx,y:(p.y-stats.my)/stats.sy,target:p.label===positive?1:0})),[points,stats,positive]);
 function reset(){const f:Frame={network:init([2,...sizes,1],seed+arch),loss:Math.LN2,epoch:0};framesRef.current=[f];setHistory([f]);stepRef.current=0;setStep(0);setPlaying(false);setError("");}
 useEffect(()=>{reset();},[points,seed,arch]);
 const frame=history[Math.min(step,Math.max(0,history.length-1))]??{network:init([2,...sizes,1],seed+arch),loss:Math.LN2,epoch:0};
 function goToStep(value:number){stepRef.current=value;setStep(value);setPlaying(false);}
 function next(){setError("");if(stepRef.current<framesRef.current.length-1){const n=stepRef.current+1;stepRef.current=n;setStep(n);return;}if(stepRef.current>=epochs){setPlaying(false);return;}try{const result=trainOne(framesRef.current[framesRef.current.length-1].network,data,activation,learningRate);const f:Frame={...result,epoch:framesRef.current[framesRef.current.length-1].epoch+1};const all=[...framesRef.current,f];framesRef.current=all;stepRef.current=all.length-1;setHistory(all);setStep(all.length-1);}catch(e){setError(e instanceof Error?e.message:"Training failed");setPlaying(false);}}
 useEffect(()=>{trainRef.current=next;});
 useEffect(()=>{if(!playing)return;const id=window.setInterval(()=>trainRef.current(),120);return()=>window.clearInterval(id);},[playing]);
 useEffect(()=>{if(step>=epochs)setPlaying(false);},[step,epochs]);
 const grid=useMemo(()=>{const cells:{x:number;y:number;v:number}[]=[];for(let iy=0;iy<30;iy++)for(let ix=0;ix<30;ix++){const rawX=-1.5+ix*3/29,rawY=1.5-iy*3/29;const nx=(rawX-stats.mx)/stats.sx,ny=(rawY-stats.my)/stats.sy;cells.push({x:ix,y:iy,v:forward(frame.network,nx,ny,activation).out});}return cells;},[frame,activation,stats]);
 return {activation,setActivation,sizes,setSizes,setArch,history,step,setStep:goToStep,playing,setPlaying,error,reset,next,frame,positive,stats,grid};
}
