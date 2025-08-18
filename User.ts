import { Schema, model, Document } from "mongoose";
export interface IUser extends Document { email: string; passwordHash: string; role: "user" | "contractor" | "admin"; name?: string; }
const UserSchema=new Schema<IUser>({ email:{type:String,required:true,unique:true,index:true}, passwordHash:{type:String,required:true}, role:{type:String,enum:["user","contractor","admin"],default:"user",index:true}, name:String },{ timestamps:true });
export const User=model<IUser>("User", UserSchema);
