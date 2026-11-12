import { Injectable, Body, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { UserData } from 'entities/userdata.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from 'dto/create-user.dto';
import { UpdateUserDto } from 'dto/update-user.dto';
import { comparePasswords, encodePassword } from './utils/bcrypt';
import { JwtService } from '@nestjs/jwt';

interface UserResponse {
  id: number;
  msg: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserData) private userDataRepo: Repository<UserData>,
    private jwtService: JwtService
  ) {}  

  async registerAccount(createUserDto: CreateUserDto){
    const emailCheck = await this.checkEmailExists(createUserDto.email);
    const loginCheck = await this.checkLoginExists(createUserDto.login);

    // Email already exists
    if (emailCheck && !loginCheck) {
      return 1;
    }
    // Login already exists
    else if (!emailCheck && loginCheck){
      return 2;
    }
    // Login AND Email already exist
    else if (emailCheck && loginCheck){
      return 3;
    }

    // Hashing the password
    const hashedPassword = encodePassword(createUserDto.password);
    const newCreateUserDto = {login: createUserDto.login, email: createUserDto.email, password: hashedPassword}

    return await this.userDataRepo.save(newCreateUserDto);
  }

  async validateAccount(login: string, password: string){
    const userDB = await this.findUserByLogin(login);
    if (userDB){
      const matched = comparePasswords(password, userDB.password)
      if (matched){
        const {password, ...user} = userDB;
        return this.jwtService.sign(user);
      }
      else {
        return 1;
      }
    }
    else {
      return 2;
    }
  }

  async checkEmailExists(email: string): Promise<boolean> {
    // Returns true if found, false otherwise
    return await this.userDataRepo.existsBy({ email }); 
  }

  async checkLoginExists(login: string): Promise<boolean> {
    // Returns true if found, false otherwise
    return await this.userDataRepo.existsBy({ login }); 
  }

  async findUserByLogin(username: string){
    if (!username){
      return null;
    }

    return await this.userDataRepo.findOne({
      where: {
          login: username
      }
    })
  }

  
}
