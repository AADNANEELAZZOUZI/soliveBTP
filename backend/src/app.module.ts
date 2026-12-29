import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ChantiersModule } from './chantiers/chantiers.module';
import { LotsModule } from './lots/lots.module';
import { RapportsModule } from './rapports/rapports.module';
import { IncidentsModule } from './incidents/incidents.module';

@Module({
  imports: [AuthModule, UsersModule, ChantiersModule, LotsModule, RapportsModule, IncidentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
