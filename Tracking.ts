import { Schema, model, Document, Types } from "mongoose";
export interface ITracking extends Document { jobId: Types.ObjectId; contractorId: Types.ObjectId; lat: number; lng: number; ts: Date; }
const TrackingSchema=new Schema<ITracking>({ jobId:{type:Schema.Types.ObjectId,ref:"Job",required:true,index:true}, contractorId:{type:Schema.Types.ObjectId,ref:"User",required:true}, lat:{type:Number,required:true}, lng:{type:Number,required:true}, ts:{type:Date,default:()=>new Date()} },{ timestamps:true });
export const Tracking=model<ITracking>("Tracking", TrackingSchema);
