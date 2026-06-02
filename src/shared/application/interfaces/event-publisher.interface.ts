export interface DomainEvent {
  readonly eventName: string;
  readonly timestamp: Date;
}

export interface EventPublisherInterface {
  publish(event: DomainEvent): Promise<void>;
}
