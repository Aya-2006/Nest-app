import { Controller, Get, Post, Req } from "@nestjs/common";
import { UserService } from "./user.service";
import { IUser } from "src/common";
import type { IAuthRequest } from "src/common/interfaces/token.interface";

@Controller('user')
export class UserController{
    constructor(private readonly userService: UserService) { }
    
    @Get()
    profile(
        @Req()
        req:IAuthRequest,
    ): {
        message:string
        }{
        console.log({
            lang: req.headers['accept-language'],
            Credentials: req.credentials,
        })
            
        return {message:'Done'}
    }

    @Post()
    profil32(): { message: string }{
        return {message:'Done'}
    }
 @Get('/list')
    profil2(): { message: string }{
        return {message:'Done'}
    }


    @Get()
    allUsers(): { message: string; data: { users: IUser[] } }{
        const users:IUser[]=this.userService.allUsers()
        return {message:'Done', data:{users}}
    }
}