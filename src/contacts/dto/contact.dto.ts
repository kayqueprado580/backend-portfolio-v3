import { IsNotEmpty } from 'class-validator';

export class ContactDTO {
    @IsNotEmpty()
    linkedin: string;

    @IsNotEmpty()
    linkedin_url: string;

    @IsNotEmpty()
    github: string;

    @IsNotEmpty()
    github_url: string;

    locate?: string;
    phone?: string;

    @IsNotEmpty()
    email: string;
}