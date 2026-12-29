import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { hash } from 'bcryptjs';
import { Model } from 'mongoose';
import { AppModule } from '../app.module';
import { Role } from '../users';
import { User } from '../users/user.schema';

const utilisateurs = [
  { nom: 'Admin Solive', email: 'admin@solive.ma', role: Role.ADMIN },
  { nom: 'Conducteur Solive', email: 'conducteur@solive.ma', role: Role.CONDUCTEUR },
  { nom: 'Chef Un', email: 'chef1@solive.ma', role: Role.CHEF_CHANTIER },
  { nom: 'Chef Deux', email: 'chef2@solive.ma', role: Role.CHEF_CHANTIER },
];

async function seed(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const configService = app.get(ConfigService);
    const userModel = app.get<Model<User>>(getModelToken(User.name));
    const motDePasse = configService.getOrThrow<string>('SEED_PASSWORD');
    let total = 0;

    for (const utilisateur of utilisateurs) {
      const passwordHash = await hash(motDePasse, 10);
      const resultat = await userModel.updateOne(
        { email: utilisateur.email },
        { $setOnInsert: { ...utilisateur, passwordHash } },
        { upsert: true },
      );
      total += resultat.upsertedCount;
    }

    console.log(`Seed terminé : ${total} utilisateur(s) créé(s).`);
  } finally {
    await app.close();
  }
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});