import { MiddlewareConsumer, Module, RequestMethod } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { TokenModel, TokenRepository, UserModel, UserRepository } from "src/DB";
import { TokenService } from "src/common/services/token.service";
import { JwtService } from "@nestjs/jwt";
import { setDefultLanguage } from "src/common";
import { AuthenticationMiddleware } from "src/common/middleware/authentication.middleware";

@Module({
    imports: [UserModel,TokenModel],
    controllers: [UserController],
    providers: [UserService,TokenService,UserRepository,JwtService,TokenRepository],
    exports:[],
})
export class UserModule{
    configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(setDefultLanguage,AuthenticationMiddleware )
        .forRoutes(UserController);
  }}