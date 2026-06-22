import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(PrismaService.name);
    constructor() {
        const connectionString = process.env.DATABASE_URL;

        if (!connectionString) {
            throw new Error('DATABASE_URL is required for Prisma initialization.');
        }

        super({
            adapter: new PrismaPg({
                connectionString,
            }),
        });
    }

    async onModuleInit() {
        await this.$connect();
        this.logger.log('Database connected successfully'); 
    }

    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.warn('Database disconnected successfully');
    }
}
