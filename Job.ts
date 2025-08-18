import { Schema, model, Document, Types } from "mongoose";
export type JobStatus="pending"|"assigned"|"accepted"|"in_progress"|"completed"|"cancelled";
export interface IJob extends Document { propertyId: Types.ObjectId; customerId: Types.ObjectId; contractorId?: Types.ObjectId; priceCents: number; status: JobStatus; scheduledAt?: Date; photos?: string[]; notes?: string; }
const JobSchema=new Schema<IJob>({ propertyId:{type:Schema.Types.ObjectId,ref:"Property",required:true,index:true}, customerId:{type:Schema.Types.ObjectId,ref:"User",required:true,index:true}, contractorId:{type:Schema.Types.ObjectId,ref:"User",index:true}, priceCents:{type:Number,required:true}, status:{type:String,enum:["pending","assigned","accepted","in_progress","completed","cancelled"],default:"pending",index:true}, scheduledAt:Date, photos:[String], notes:String },{ timestamps:true });
export const Job=model<IJob>("Job", JobSchema);
