import { Schema, model, Document, Types } from "mongoose";
export interface IProperty extends Document { ownerId: Types.ObjectId; name: string; address: string; city?: string; state?: string; zip?: string; notes?: string; }
const PropertySchema=new Schema<IProperty>({ ownerId:{type:Schema.Types.ObjectId,ref:"User",required:true,index:true}, name:{type:String,required:true}, address:{type:String,required:true}, city:String,state:String,zip:String,notes:String },{ timestamps:true });
export const Property=model<IProperty>("Property", PropertySchema);
