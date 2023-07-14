import { IsNotEmpty } from 'class-validator';

export class ProjectDTO {
    @IsNotEmpty()
    title: string;

    subtitle?: string;

    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    url: string;

    image?: string;    
}