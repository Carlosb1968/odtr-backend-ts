import { Request, Response, NextFunction } from "express";
import { Property } from "../models/Property.js";
import { Types } from "mongoose";
export async function createProperty(req:Request,res:Response,next:NextFunction){ try{ const ownerId=(req as any).user?.userId; const doc=await Property.create({ ...req.body, ownerId:new Types.ObjectId(ownerId) }); res.status(201).json({ success:true, data:doc }); } catch(err){ next(err as Error); } }
export async function listProperties(req:Request,res:Response,next:NextFunction){ try{ const ownerId=(req as any).user?.userId; const docs=await Property.find({ ownerId }); res.json({ success:true, data:docs }); } catch(err){ next(err as Error); } }
