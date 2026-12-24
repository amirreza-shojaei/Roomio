"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { transfersApi } from "../api/transfersApi";
import { TRANSFERS_PAGE_SIZE } from "../api/constant";
import type { TransferRequest, TransferStatus, TransferStatsData } from "../types/transfer.types";

const emptyStats: TransferStatsData = { total: 0, pending: 0, approved: 0, rejected: 0 };
const toMillis = (value: number | string | null | undefined): number => value == null ? 0 : typeof value === "number" ? value : new Date(value).getTime() || 0;
export default function useTransfers() {
 const [transfers,setTransfers] = useState<TransferRequest[]>([]);
 const [stats,setStats] = useState(emptyStats);
 const [search,setSearchState] = useState("");
 const [statusFilter,setStatusFilterState] = useState<TransferStatus | "all">("all");
 const [selectedTransfer,setSelectedTransfer] = useState<TransferRequest | null>(null);
 const [loading,setLoading] = useState(true); const [saving,setSaving] = useState(false);
 const [error,setError] = useState<string | null>(null);
 const [page,setPage] = useState(1); const [totalPages,setTotalPages] = useState(1); const [totalCount,setTotalCount] = useState(0);
 const [nextPage,setNextPage] = useState<number | null>(null); const [previousPage,setPreviousPage] = useState<number | null>(null);
 const requestId = useRef(0);
 const loadTransfers = useCallback(async (showLoading = true) => {
  const request = ++requestId.current; if (showLoading) setLoading(true);
  try {
   const response = await transfersApi.list({ status: statusFilter, page, pageSize: TRANSFERS_PAGE_SIZE, search });
   if (request !== requestId.current) return;
   const items: TransferRequest[] = response.transfers.map((item) => ({
    id:item.id, student:{id:item.student?.id ?? 0,name:item.student?.name ?? "نامشخص",studentNumber:item.student?.studentNumber ?? "—",phone:item.student?.phone ?? null,avatar:item.student?.avatar ?? null},
    currentRoom:{building:item.currentRoom?.building ?? "—",roomNumber:item.currentRoom?.roomNumber ?? "—",floor:item.currentRoom?.floor ?? 0,bedNumber:item.currentRoom?.bedNumber ?? null},
    targetRoom:{building:item.targetRoom?.building ?? "—",roomNumber:item.targetRoom?.roomNumber ?? "—",floor:item.targetRoom?.floor ?? 0,bedNumber:item.targetRoom?.bedNumber ?? null},
    reason:item.reason ?? item.description ?? "—",description:item.description ?? item.reason ?? "—",
    status:item.status.toLowerCase() === "pending_admin" || item.status.toLowerCase() === "pending" ? "pending" : item.status.toLowerCase() === "approved" ? "approved" : "rejected",
    adminNote:item.adminNote ?? null,createdAt:toMillis(item.createdAt),reviewedAt:toMillis(item.reviewedAt)
   }));
   setTransfers(items); setTotalCount(response.count); setTotalPages(Math.max(1,response.totalPages || 1)); setNextPage(response.nextPage); setPreviousPage(response.previousPage);
   setStats({total:response.count,pending:items.filter(x=>x.status==="pending").length,approved:items.filter(x=>x.status==="approved").length,rejected:items.filter(x=>x.status==="rejected").length});
   setSelectedTransfer(current=>current ? items.find(x=>x.id===current.id) ?? null : null); setError(null);
  } catch(e) { if(request===requestId.current) setError(e instanceof Error?e.message:"دریافت درخواست‌های جابه‌جایی ناموفق بود."); }
  finally { if(request===requestId.current) setLoading(false); }
 },[statusFilter,page,search]);
 useEffect(()=>{void loadTransfers();},[loadTransfers]);
 const updateTransferStatus = useCallback(async (id:number,status:TransferStatus,note:string):Promise<boolean>=>{
  if(status==="pending") return false;
  setSaving(true);setError(null);
  try { await transfersApi.review(id,status,note); await loadTransfers(false); return true; }
  catch(e){setError(e instanceof Error?e.message:"ثبت تصمیم مدیر ناموفق بود.");return false;}
  finally{setSaving(false);}
 },[loadTransfers]);
 const filteredTransfers = useMemo(()=>transfers,[transfers]);
 return {transfers,filteredTransfers,stats,search,setSearch:(v:string)=>{setPage(1);setSearchState(v);},statusFilter,setStatusFilter:(v:TransferStatus|"all")=>{setPage(1);setStatusFilterState(v);},selectedTransfer,setSelectedTransfer,updateTransferStatus,loading,saving,error,refresh:()=>loadTransfers(true),page,pageSize:TRANSFERS_PAGE_SIZE,totalPages,totalCount,nextPage,previousPage,goToPage:(v:number)=>setPage(Math.min(Math.max(1,v),totalPages))};
}
