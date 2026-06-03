import { MigrationInterface, QueryRunner, TableForeignKey } from 'typeorm';

export class AddBrandIdToModels1780449418998 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createForeignKey(
      'models',
      new TableForeignKey({
        columnNames: ['brand_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'brands',
        onDelete: 'SET NULL',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('models');
    const foreignKey = table.foreignKeys.find(
      (fk) => fk.columnNames.indexOf('brand_id') !== -1,
    );
    if (foreignKey) {
      await queryRunner.dropForeignKey('models', foreignKey);
    }
  }
}
