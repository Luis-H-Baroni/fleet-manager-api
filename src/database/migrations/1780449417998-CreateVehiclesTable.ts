import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateVehiclesTable1780449417998 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'vehicles',
        columns: [
          {
            name: 'id',
            type: 'uniqueidentifier',
            isPrimary: true,
            default: 'NEWID()',
          },
          {
            name: 'license_plate',
            type: 'nvarchar',
            length: '10',
            isUnique: true,
            isNullable: false,
          },
          {
            name: 'chassis',
            type: 'nvarchar',
            length: '50',
            isUnique: true,
            isNullable: false,
          },
          {
            name: 'renavam',
            type: 'nvarchar',
            length: '20',
            isUnique: true,
            isNullable: false,
          },
          {
            name: 'year',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'model_id',
            type: 'uniqueidentifier',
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

    await queryRunner.createForeignKey(
      'vehicles',
      new TableForeignKey({
        columnNames: ['model_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'models',
        onDelete: 'NO ACTION',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('vehicles');
    const foreignKey = table.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('model_id') !== -1,
    );
    if (foreignKey) {
      await queryRunner.dropForeignKey('vehicles', foreignKey);
    }
    await queryRunner.dropTable('vehicles');
  }
}
