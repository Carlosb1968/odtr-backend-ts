import { Schema, model, Document, Types } from "mongoose";
export interface IMessage extends Document { jobId: Types.ObjectId; senderId: Types.ObjectId; text: string; }
const MessageSchema=new Schema<IMessage>({ jobId:{type:Schema.Types.ObjectId,ref:"Job",required:true,index:true}, senderId:{type:Schema.Types.ObjectId,ref:"User",required:true}, text:{type:String,required:true} },{ timestamps:true });
export const Message=model<IMessage>("Message", MessageSchema);
