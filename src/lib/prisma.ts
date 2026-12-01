import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@/generated/prisma/client"

// Prisma 7 exige driver adapter. O fallback não roteável mantém o build
// (coleta de metadados das rotas) independente do banco.
const connectionString =
    process.env.DATABASE_URL || "postgresql://invalid:invalid@127.0.0.1:5432/invalid"

const prismaClientSingleton = () => {
    return new PrismaClient({ adapter: new PrismaPg({ connectionString }) })
}

declare global {
    var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma
