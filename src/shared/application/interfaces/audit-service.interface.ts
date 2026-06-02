export interface AuditEntry {
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'READ';
  entity: string;
  entityId: string;
  performedBy: string;
  timestamp: Date;
  payloadBefore?: any;
  payloadAfter?: any;
  ipAddress?: string;
  requestId?: string;
}

export interface AuditServiceInterface {
  log(entry: AuditEntry): Promise<void>;
}
