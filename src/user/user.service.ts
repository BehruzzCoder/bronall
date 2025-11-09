import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { hashSync } from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService){}
  async login(phone: string, password: string) {
    const user = await this.prisma.user.findUnique({where: {phone}});
    if(!user){
      throw new BadRequestException("User not found");
    }
    const isPasswordValid = hashSync(password, user.password);
    if(!isPasswordValid){
      throw new BadRequestException("Invalid password");
    }
    return user;
  }
  async create(createUserDto: CreateUserDto) {
    const { phone, password, name, role } = createUserDto;
    let hashPassword = hashSync(password, 10);
    const newUser = await this.prisma.user.create({
      data: {
        phone,
        password: hashPassword,
        name,
        ...(role !== undefined ? { role: role as any } : {}),
      },
    });
    return newUser;
  }

  findAll() {
    let users = this.prisma.user.findMany()
    return users;
  }

  findOne(id: number) {
    let user = this.prisma.user.findUnique({where: {id}});
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.findFirst({where: {id}});
    if(!user){
      throw new BadRequestException("User not found");
    }

    const { role, ...rest } = updateUserDto as any;
    const data: any = { ...rest };
    if (role !== undefined) {
      data.role = { set: role };
    }

    return this.prisma.user.update({
      where: {id},
      data
    });
  }

  remove(id: number) {
    return this.prisma.user.delete({where: {id}});
  }
}
