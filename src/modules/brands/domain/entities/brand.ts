export class Brand {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly createdBy: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
