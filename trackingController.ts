import { Request, Response, NextFunction } from "express";
import { Tracking } from "../models/Tracking.js";
import { Types } from "mongoose";
import { io } from "../socket.js";
export async function sendTrackingController(req:Request,res:Response,next:NextFunction){ try{ const { lat,lng }=req.body; const jobId=req.body.jobId || req.params.jobId; const contractorId=(req as any).user?.userId; const doc=await Tracking.create({ jobId:new Types.ObjectId(jobId), contractorId, lat, lng, ts:new Date() }); io.to(jobId).emit("tracking:update",{ jobId, lat, lng, ts:Date.now() }); res.status(201).json({ success:true, data:doc }); } catch(err){ next(err as Error); } }
export async function listTrackingController(req:Request,res:Response,next:NextFunction){ try{ const jobId=req.params.jobId; const docs=await Tracking.find({ jobId }).sort({ ts:-1 }).limit(100); res.json({ success:true, data:docs }); } catch(err){ next(err as Error); } }
