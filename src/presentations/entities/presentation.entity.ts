import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Presentation {
  @Field()
  id: number;
  @Field()
  title: string;
  @Field()
  subtitle: string;
  @Field()
  body: string;
}