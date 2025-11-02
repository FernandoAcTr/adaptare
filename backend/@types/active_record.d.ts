type FindMethod<TModel, EntityWhereInput, EntityFindManyArgs> = (
  where?: EntityWhereInput,
  args?: Omit<EntityFindManyArgs, 'where'>
) => Promise<TModel[]>

type FindOneMethod<TModel, EntityWhereInput, EntityFindFirstArgs> = (
  where: EntityWhereInput,
  args?: Omit<EntityFindFirstArgs, 'where'>
) => Promise<TModel | null>

type CreateMethod<TModel, EntityCreateInput, EntityUncheckedCreateInput> = (
  data: EntityCreateInput | EntityUncheckedCreateInput
) => Promise<TModel>

type UpdateMethod<TModel, EntityWhereUniqueInput, EntityUpdateInput> = (
  where: EntityWhereUniqueInput,
  data: EntityUpdateInput
) => Promise<TModel>

type DeleteMethod<TModel, EntityWhereUniqueInput> = (where: EntityWhereUniqueInput) => Promise<TModel>

type CountMethod<EntityWhereUniqueInput> = (where?: EntityWhereUniqueInput) => Promise<number>
