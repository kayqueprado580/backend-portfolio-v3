import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Contact {
  @Field()
  id: number;
  @Field()
  linkedin: string;
  @Field()
  linkedin_url: string;
  @Field()
  github: string;
  @Field()
  github_url: string;
  @Field()
  locate: string;
  @Field()
  phone: string;
  @Field()
  email: string;
}