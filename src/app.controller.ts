import { Controller, Get, Post, Patch, Body, ValidationPipe, HttpException, HttpStatus, UseGuards, Req} from '@nestjs/common';
import { AppService } from './app.service';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'dto/create-user.dto';
import { UpdateUserDto } from 'dto/update-user.dto';
import { LocalGuard } from './guards/local.guard';
import type { Request } from 'express';
import { JwtAuthGuard } from './guards/jwt.guard';

interface UserResponse {
  id: number;
  msg: string;
}

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService,
  ) {}

  @Get()
  getAnswer(): UserResponse {
    return this.appService.getAnswer();
  }

  @Get('/status')
  @UseGuards(JwtAuthGuard)
  status(@Req() req: Request){
    return req.user;
  }

  @Post('/reg')
  async register(@Body(ValidationPipe) createUserDto: CreateUserDto)  {
    const response = await this.authService.registerAccount(createUserDto);

    if (typeof response === 'number' && Number.isInteger(response)){
      let msg = "Unable to register a user";
      let err = "Forbidden";
      if (response == 1) {
        msg = 'User with this email already exist'
        err = 'Email already exists'
      }
      else if (response == 2){
        msg = 'User with this login already exist'
        err = 'Login already exists'
      }
      else if (response == 3){
        msg = 'User with this login and email already exist'
        err = 'Login and email already exist'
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
    
    return response;
  }

  @Post('/log')
  @UseGuards(LocalGuard)
  async login(@Req() req: Request) {
    return req.user;
  }

  @Patch('/upd')
  update(@Body(ValidationPipe) updateUserDto: UpdateUserDto) {
    
  }

}

