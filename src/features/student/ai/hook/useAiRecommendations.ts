"use client";
import { useCallback, useState } from "react";
import type { AIMatch, AIRecommendation } from "../types/ai.types";
import { aiApi, AiMatchingError } from "../api/aiApi";
import { mapAiResponse, validateIntroduction } from "../util/ai.utils";
export function useAiRecommendations(initialRequest = "") {
  const [request,setRequest]=useState(initialRequest); const [recommendation,setRecommendation]=useState<AIRecommendation|null>(null);
  const [selectedMatch,setSelectedMatch]=useState<AIMatch|null>(null); const [loading,setLoading]=useState(false);
  const [error,setError]=useState<string|null>(null); const [errorStatus,setErrorStatus]=useState<number|null>(null);
  const generate=useCallback(async(value=request)=>{
    const clean=value.trim(); const validation=validateIntroduction(clean);
    if(validation){setError(validation);setErrorStatus(400);return;}
    if(loading)return;
    setLoading(true);setError(null);setErrorStatus(null);
    try { const response=await aiApi.recommendations(clean); setRecommendation(mapAiResponse(response,clean)); setRequest(clean); setSelectedMatch(null); }
    catch(e){const err=e instanceof AiMatchingError?e:null;setError(e instanceof Error?e.message:"دریافت پیشنهادهای هوشمند ناموفق بود.");setErrorStatus(err?.status ?? null);}
    finally{setLoading(false);}
  },[request,loading]);
  const reset=useCallback(()=>{setRecommendation(null);setSelectedMatch(null);setError(null);setErrorStatus(null);},[]);
  return {request,setRequest,recommendation,selectedMatch,setSelectedMatch,loading,error,errorStatus,generate,reset};
}
