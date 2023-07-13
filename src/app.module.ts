import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SummariesModule } from './summaries/summaries.module';

@Module({
  imports: [
        UsersModule, 
        AuthModule, SummariesModule],
  controllers: [
        AuthController, AppController],
  providers: [AppService],
})
export class AppModule { }
