import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BookingSection } from './sections/home/BookingSection';
import { RoomsSection } from '../pages/sections/home/RoomsSection';
import { HeaderComponent } from '../pages/components/HeaderComponet';

export class HomePage extends BasePage {

    readonly booking: BookingSection;
    readonly rooms: RoomsSection;
    readonly header: HeaderComponent;

    constructor(page: Page) {
        super(page);

        this.booking = new BookingSection(page);
        this.rooms = new RoomsSection(page);
        this.header = new HeaderComponent(page);
    }

    async open(url: string): Promise<void> {
        await this.navigate(url);
    }
}