import { IsNotEmpty } from 'class-validator';

export class KnowledgeDTO {
    @IsNotEmpty()
    title: string;
    subtitle?: string;

    @IsNotEmpty()
    type?: string;
    description?: string;
    icon: string;
}
