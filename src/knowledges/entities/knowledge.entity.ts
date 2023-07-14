import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Knowledge {
  @Field()
  id: number;
  @Field()
  title: string;
  @Field()
  subtitle: string;
  @Field()
  type: string;
  @Field()
  description: string;
  @Field()
  icon: string;
}