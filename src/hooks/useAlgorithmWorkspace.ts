"use client";
import { useEffect, useMemo, useState } from "react";
import { generateDataset, type DatasetName } from "@/lib/datasets/generateDataset";
import { runAlgorithm } from "@/lib/algorithms/engine";
import { DEFAULT_PARAMETERS, type AlgorithmName, type AlgorithmParameters } from "@/lib/algorithms/types";
import { datasets, classificationAlgorithms, algorithmGuides } from "@/lib/algorithms/catalog";
import { getSnapshotAt } from "@/lib/execution/timeline";
import { formatMetric } from "@/lib/utils/format";
export function useAlgorithmWorkspace(){
 const [sidebarOpen,setSidebarOpen]=useState(true),[algorithm,setAlgorithm]=useState<AlgorithmName>("K-Means"),[dataset,setDataset]=useState<DatasetName>("blobs"),[samples,setSamples]=useState(200),[noise,setNoise]=useState(0.05),[seed,setSeed]=useState(42),[parameters,setParameters]=useState<AlgorithmParameters>(DEFAULT_PARAMETERS),[currentStep,setCurrentStep]=useState(0),[playing,setPlaying]=useState(false);
 const data=useMemo(()=>generateDataset({type:dataset,samples,noise,seed}),[dataset,samples,noise,seed]);
 const result=useMemo(()=>runAlgorithm({algorithm,points:data.points,parameters,seed}),[algorithm,data,parameters,seed]);
 const totalSteps=Math.max(1,result.snapshots.length),currentSnapshot=getSnapshotAt(result.snapshots,currentStep),selectedDataset=datasets.find(d=>d.name===dataset),guide=algorithmGuides[algorithm],showLabels=classificationAlgorithms.includes(algorithm)||algorithm==="Neural Network";
 useEffect(()=>{if(!playing)return;if(currentStep>=totalSteps-1){setPlaying(false);return;}const timer=window.setTimeout(()=>setCurrentStep(step=>Math.min(step+1,totalSteps-1)),1000);return()=>window.clearTimeout(timer);},[playing,currentStep,totalSteps]);
 function resetExecution(){setCurrentStep(0);setPlaying(false);}
 function updateParameter<K extends keyof AlgorithmParameters>(key:K,value:AlgorithmParameters[K]){setParameters(previous=>({...previous,[key]:value}));resetExecution();}
 function selectAlgorithm(value:string){const next=value as AlgorithmName;setAlgorithm(next);if(next==="Linear Regression")setDataset("linear-regression");else if(next==="Neural Network")setDataset("xor");else if(dataset==="linear-regression")setDataset("blobs");resetExecution();}
 function togglePlay(){if(currentStep>=totalSteps-1)setCurrentStep(0);setPlaying(value=>!value);}
 return {sidebarOpen,setSidebarOpen,algorithm,setAlgorithm,dataset,setDataset,samples,setSamples,noise,setNoise,seed,setSeed,parameters,setParameters,currentStep,setCurrentStep,playing,setPlaying,data,result,totalSteps,currentSnapshot,selectedDataset,guide,showLabels,resetExecution,updateParameter,selectAlgorithm,togglePlay,formatMetric};
}
