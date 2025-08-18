import { Job, JobStatus } from "../models/Job.js";
import { Types } from "mongoose";
export async function createJob(input:{propertyId:string;customerId:string;priceCents:number;scheduledAt?:Date;notes?:string;}){
  const job=await Job.create({ propertyId:new Types.ObjectId(input.propertyId), customerId:new Types.ObjectId(input.customerId), priceCents:input.priceCents, status:"pending", scheduledAt:input.scheduledAt, notes:input.notes }); return job;
}
export async function listJobs(filter:{customerId?:string;contractorId?:string;status?:JobStatus}){
  const q:any={}; if(filter.customerId) q.customerId=new Types.ObjectId(filter.customerId); if(filter.contractorId) q.contractorId=new Types.ObjectId(filter.contractorId); if(filter.status) q.status=filter.status; return Job.find(q).sort({createdAt:-1});
}
export async function getJob(id:string){ return Job.findById(id); }
export async function assignJob(jobId:string, contractorId:string){ return Job.findByIdAndUpdate(jobId, { contractorId:new Types.ObjectId(contractorId), status:"assigned" }, { new:true }); }
export async function contractorAccept(jobId:string, contractorId:string){ return Job.findOneAndUpdate({ _id:jobId, contractorId }, { status:"accepted" }, { new:true }); }
export async function updateStatus(jobId:string, status:JobStatus){ return Job.findByIdAndUpdate(jobId, { status }, { new:true }); }
