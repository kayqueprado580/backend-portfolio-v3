import { IsNotEmpty } from 'class-validator';

export class PresentationDTO {
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    subtitle: string;
    
    body: string;
}
