import { Injectable } from '@nestjs/common';

interface UserResponse {
  id: number;
  msg: string;
}

@Injectable()
export class AppService {
  getAnswer(): UserResponse {
    return {id: 0, msg: "Hello from backend in json"};
  }
}
