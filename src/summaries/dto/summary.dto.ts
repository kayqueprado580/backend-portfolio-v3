import { IsNotEmpty } from 'class-validator';

export class SummaryDTO {
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    subtitle: string;
    
    body: string;
    createdAt: Date;
    updatedAt: Date;
}
