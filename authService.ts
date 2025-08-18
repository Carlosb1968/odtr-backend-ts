import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { env } from "../config/env.js";
export async function register(email:string,password:string,role:"user"|"contractor"|"admin"="user",name?:string){ const existing=await User.findOne({email}); if(existing) throw new Error("Email already registered"); const passwordHash=await bcrypt.hash(password,10); const user=await User.create({email,passwordHash,role,name}); return user; }
export async function login(email:string,password:string){ const user=await User.findOne({email}); if(!user) throw new Error("Invalid credentials"); const ok=await bcrypt.compare(password,user.passwordHash); if(!ok) throw new Error("Invalid credentials"); const token=jwt.sign({userId:user._id.toString(), role:user.role}, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN }); return { token, user }; }
