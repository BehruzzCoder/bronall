import { Global, Module } from '@nestjs/common';
import { PrismaService } from '/home/behruz/Desktop/bronall/src/prisma/prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  imports: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
