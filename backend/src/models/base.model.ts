export abstract class BaseModel<TModel extends { id?: any }> {
  static delegate: any

  constructor(data: TModel) {
    Object.assign(this, data)
  }

  async save(this: any): Promise<this> {
    const modelClass = this.constructor as any
    const delegate = modelClass.delegate

    if (!this.id) {
      const created = await delegate.create({ data: { ...this } })
      Object.assign(this, created)
    } else {
      const updated = await delegate.update({ where: { id: this.id }, data: { ...this } })
      Object.assign(this, updated)
    }
    return this
  }

  async remove(this: any): Promise<void> {
    const modelClass = this.constructor as any
    const delegate = modelClass.delegate
    if (!this.id) throw new Error('Entity must have an id to be deleted')
    await delegate.delete({ where: { id: this.id } })
  }
}

type Delegate = {
  findFirst: (args: any) => Promise<any | null>
  findMany: (args: any) => Promise<any[]>
  create: (args: any) => Promise<any>
  update: (args: any) => Promise<any>
  delete: (args: any) => Promise<any>
  count: (args: any) => Promise<number>
}

export function createActiveRecord<
  TModel extends BaseModel<{ id?: any }>,
  TPayload,
  TDelegate extends Delegate,
  EntityWhereInput,
  EntityFindFirstArgs,
  EntityFindManyArgs,
  EntityCreateInput,
  EntityUncheckedCreateInput,
  EntityUpdateInput,
  EntityWhereUniqueInput
>(ModelClass: new (data: TPayload) => TModel, delegate: TDelegate) {
  abstract class ActiveRecordModel extends ModelClass {
    public static readonly delegate = delegate

    static async findOne(where: EntityWhereInput, args?: Omit<EntityFindFirstArgs, 'where'>): Promise<TModel | null> {
      const data = await delegate.findFirst({ ...args, where } as EntityFindFirstArgs)
      return data ? new ModelClass(data as TPayload) : null
    }

    static async find(where?: EntityWhereInput, args?: Omit<EntityFindManyArgs, 'where'>): Promise<TModel[]> {
      const rows = await delegate.findMany({ where, ...args } as EntityFindManyArgs)
      return rows.map((r: any) => new ModelClass(r as TPayload))
    }

    static async create(data: EntityCreateInput | EntityUncheckedCreateInput): Promise<TModel> {
      const newRecord = await delegate.create({ data })
      return new ModelClass(newRecord as TPayload)
    }

    static async update(where: EntityWhereUniqueInput, data: EntityUpdateInput): Promise<TModel> {
      const updated = await delegate.update({ where, data })
      return new ModelClass(updated as TPayload)
    }

    static async delete(where: EntityWhereUniqueInput): Promise<TModel> {
      const deleted = await delegate.delete({ where })
      return new ModelClass(deleted as TPayload)
    }

    static async count(where?: EntityWhereUniqueInput): Promise<number> {
      return delegate.count({ where } as any)
    }
  }

  return ActiveRecordModel as typeof ActiveRecordModel & {
    new (data: TPayload): TModel
  }
}

export function Model(prismaClientDelegate: any): ClassDecorator {
  return (target: Function) => {
    const activeRecordMethods = createActiveRecord(target as any, prismaClientDelegate)

    target.prototype.constructor.find = activeRecordMethods.find
    target.prototype.constructor.findOne = activeRecordMethods.findOne
    target.prototype.constructor.create = activeRecordMethods.create
    target.prototype.constructor.update = activeRecordMethods.update
    target.prototype.constructor.delete = activeRecordMethods.delete
    target.prototype.constructor.count = activeRecordMethods.count

    return target as any
  }
}
