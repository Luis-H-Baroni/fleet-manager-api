import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateModelsTable1780449416998 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'models',
        columns: [
          {
            name: 'id',
            type: 'uniqueidentifier',
            isPrimary: true,
            default: 'NEWID()',
          },
          {
            name: 'name',
            type: 'nvarchar',
            length: '100',
            isUnique: true,
            isNullable: false,
          },
          {
            name: 'brand_id',
            type: 'uniqueidentifier',
            isUnique: false,
            isNullable: true,
          },
          {
            name: 'created_by',
            type: 'nvarchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'datetime',
            default: 'GETDATE()',
            isNullable: false,
          },
          {
            name: 'updated_at',
            type: 'datetime',
            default: 'GETDATE()',
            isNullable: false,
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('models');
  }
}
