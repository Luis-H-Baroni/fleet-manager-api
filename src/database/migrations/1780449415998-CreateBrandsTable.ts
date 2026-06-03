import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateBrandsTable1780449415998 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'brands',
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
    await queryRunner.dropTable('brands');
  }
}
