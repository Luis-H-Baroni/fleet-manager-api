import * as bcrypt from 'bcrypt';

export async function seedDefaultUser(queryRunner: any): Promise<void> {
  const tableName = 'users';
  const nickname = 'aivacol';

  const existing = await queryRunner.query(
    `SELECT id FROM ${tableName} WHERE nickname = @0`,
    [nickname],
  );

  if (existing && existing.length > 0) {
    return;
  }

  const passwordHash = await bcrypt.hash('aivacol@2026', 10);

  await queryRunner.query(
    `INSERT INTO ${tableName} (id, nickname, name, email, password_hash, created_by) VALUES (NEWID(), @0, @1, @2, @3, @0)`,
    [nickname, 'Aivacol Admin', 'admin@aivacol.com', passwordHash],
  );
}
