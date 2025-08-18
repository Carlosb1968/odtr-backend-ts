import { Request, Response, NextFunction } from "express";
import { Message } from "../models/Message.js";
import { Types } from "mongoose";
import { io } from "../socket.js";
export async function postMessageController(req:Request,res:Response,next:NextFunction){ try{ const jobId=req.params.jobId; const senderId=(req as any).user?.userId; const doc=await Message.create({ jobId:new Types.ObjectId(jobId), senderId, text:req.body.text }); io.to(jobId).emit("message:new",{ jobId, messageId:doc._id.toString(), text:doc.text, senderId }); res.status(201).json({ success:true, data:doc }); } catch(err){ next(err as Error); } }
export async function listMessagesController(req:Request,res:Response,next:NextFunction){ try{ const jobId=req.params.jobId; const docs=await Message.find({ jobId }).sort({ createdAt:1 }); res.json({ success:true, data:docs }); } catch(err){ next(err as Error); } }
