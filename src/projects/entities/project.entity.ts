import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Project {
  @Field()
  id: number;
  @Field()
  title: string;
  @Field()
  subtitle: string;
  @Field()
  description: string;
  @Field()
  url: string;

  @Field({ nullable: true })
  image?: string;
}