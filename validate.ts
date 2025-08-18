import { AnyZodObject, ZodError } from "zod";
import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors.js";
import { StatusCodes } from "http-status-codes";
export const validate=(schema:AnyZodObject)=>(req:Request,_res:Response,next:NextFunction)=>{
  try{ schema.parse({ body:req.body, query:req.query, params:req.params }); return next(); }
  catch(err){ if(err instanceof ZodError) return next(new AppError("VALIDATION_ERROR","Request validation failed",StatusCodes.BAD_REQUEST, err.flatten())); return next(err as Error); }
};
