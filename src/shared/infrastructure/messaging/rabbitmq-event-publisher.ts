import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import * as amqp from 'amqplib';
import {
  EventPublisherInterface,
  DomainEvent,
} from '../../application/interfaces/event-publisher.interface';

@Injectable()
export class RabbitMQEventPublisher
  implements EventPublisherInterface, OnModuleInit
{
  private connection: amqp.ChannelModel | null = null;
  private channel: amqp.Channel | null = null;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(RabbitMQEventPublisher.name);
  }

  async onModuleInit() {
    try {
      const url = this.configService.get<string>(
        'RABBITMQ_URL',
        'amqp://localhost:5672',
      );
      this.connection = await amqp.connect(url);
      this.channel = await this.connection.createChannel();
      this.logger.info('RabbitMQ connected');
    } catch (error) {
      this.logger.warn('RabbitMQ connection failed', error);
    }
  }

  async publish(event: DomainEvent): Promise<void> {
    if (!this.channel) {
      this.logger.warn(`Event not published (no channel): ${event.eventName}`);
      return;
    }

    try {
      const exchange = 'fleet-events';
      await this.channel.assertExchange(exchange, 'topic', { durable: true });
      this.channel.publish(
        exchange,
        event.eventName,
        Buffer.from(JSON.stringify(event)),
      );
      this.logger.info(`Event published: ${event.eventName}`);
    } catch (error) {
      this.logger.error(`Failed to publish event: ${event.eventName}`, error);
    }
  }
}
