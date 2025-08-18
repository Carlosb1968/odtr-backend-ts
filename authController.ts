import { Request, Response, NextFunction } from "express";
import { register, login } from "../services/authService.js";
export async function registerController(req:Request,res:Response,next:NextFunction){ try{ const { email,password,role,name }=req.body; const user=await register(email,password,role,name); res.status(201).json({ success:true, data:{ id:user._id, email:user.email, role:user.role } }); } catch(err){ next(err as Error); } }
export async function loginController(req:Request,res:Response,next:NextFunction){ try{ const { email,password }=req.body; const { token, user }=await login(email,password); res.json({ success:true, data:{ token, user:{ id:user._id, email:user.email, role:user.role } } }); } catch(err){ next(err as Error); } }
