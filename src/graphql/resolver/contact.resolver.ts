import { Resolver, Query, Args } from "@nestjs/graphql";
import { Contact } from "src/contacts/entities/contact.entity";
import { ContactsService } from "src/contacts/contacts.service";

@Resolver()
export class ContactResolver {
	constructor(private contactsService: ContactsService) { }

	@Query(() => [Contact])
	async contacts(
		@Args('skip', { nullable: true }) skip?: number,
		@Args('take', { nullable: true }) take?: number,
	): Promise<Contact[]> {
		const contacts = await this.contactsService.findAll(skip, take, true)
		return contacts
	}

	@Query(() => Contact)
	async contact(
		@Args('id') id: number,
	): Promise<Contact> {
		const contact = await this.contactsService.findOne(id)
		return contact
	}
}


