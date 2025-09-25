import { type Request, type Response } from "express";
import { UserService } from "../services/UserService.js";

class UserController {
  private service: UserService;


  constructor() {
    this.service = new UserService();
  }

     async getAll(req:Request,res:Response) {
    const users = await this.service.findByAll()
    return res.json(users)
  }
  
}

export default new UserController();
