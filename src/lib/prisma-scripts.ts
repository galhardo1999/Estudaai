import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient as PrismaClientGerado } from '@/generated/prisma/client'

export * from '@/generated/prisma/client'

type OpcoesPrismaClient = ConstructorParameters<typeof PrismaClientGerado>[0]
type OpcoesSemAdapter = Omit<OpcoesPrismaClient, 'adapter' | 'accelerateUrl'>

/**
 * PrismaClient para scripts avulsos (tsx). O Prisma 7 exige driver adapter;
 * este wrapper injeta o adapter do Postgres a partir de DATABASE_URL para que
 * os scripts continuem chamando `new PrismaClient()` como antes.
 */
export class PrismaClient extends PrismaClientGerado {
  constructor(opcoes: OpcoesSemAdapter = {}) {
    super({
      ...opcoes,
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' }),
    })
  }
}
