import { Page, Locator } from '@playwright/test';

export class RoomsSection {

    readonly rooms: Locator;

    constructor(private page: Page) {
        this.rooms = page.locator('#rooms .room-card');
    }

    private room(type: string): Locator {
        return this.rooms.filter({
            has: this.page.locator('h5.card-title', { hasText: type })
        });
    }

    async bookRoom(type: string) {
        await this.room(type).locator('a[href*="/reservation/"]').click();
    }

    async isRoomTypeVisible(type: string): Promise<boolean> {
        const roomCount = await this.room(type).count();
        return roomCount > 0;
    }
}