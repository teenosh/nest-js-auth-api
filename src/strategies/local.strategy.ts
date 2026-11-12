import { Injectable, HttpException, HttpStatus } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from 'passport-local';
import { AuthService } from "src/auth.service";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super({ usernameField: 'login' });
    }

    async validate(username: string, password: string) {

        const user = await this.authService.validateAccount(username, password);
        if (typeof user === 'number' && Number.isInteger(user)){
              let msg = "Unable to login";
              let err = "Forbidden";
              if (user == 1) {
                msg = 'Passwords do not match'
                err = 'Incorrect password'
              }
              else if (user == 2){
                msg = 'Could not find a user with this username'
                err = 'User not found'
              }
        
              throw new HttpException(
                {
                  statusCode: HttpStatus.FORBIDDEN,
                  message: msg,
                  error: err
                },
                HttpStatus.FORBIDDEN,
              );
        }
        
        return user;
    }
}