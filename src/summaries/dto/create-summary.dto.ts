export class CreateSummaryDto {
    id?: number;
    title: string;
    subtitle: string;
    body: string;
    userId: number;
    createdAt?: Date;
    updatedAt?: Date;
}
