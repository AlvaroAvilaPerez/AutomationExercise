import { test } from '../fixtures/test-fixtures';
import { BookingFlow } from '../flows/BookingFlow';
import { ReservationFlow } from '../flows/ReservationFlow';
import { JsonReader } from '../utils/JsonReader';
import { ReservationDatesDto } from '../dto/ReservationDatesDto';
import { ReservationGuestDto } from '../dto/ReservationGuestDto';

test.describe('Booking Flow - Single Room', () => {

    let bookingFlow: BookingFlow;
    let reservationFlow: ReservationFlow;
    let testData: ReservationDatesDto;
    let guestData: ReservationGuestDto;

    test.beforeEach(async ({ home, form, page }) => {

        bookingFlow = new BookingFlow(home);
        reservationFlow = new ReservationFlow(form, page);
        testData = JsonReader.readJson<ReservationDatesDto>('./test-data/reservationDates.json');
        guestData = JsonReader.readJson<ReservationGuestDto>('./test-data/reservationGuest.json');
    });

    test('Should calculate booking total correctly', async ({ summary, assertions }) => {

        const type = 'Single';

        await bookingFlow.searchAndSelectRoom(
            testData.checkIn,
            testData.checkOut,
            type
        );

        const expectedTotal = await summary.calculateFinalTotal(
            testData.checkIn,
            testData.checkOut,
            testData.cleaningFee,
            testData.serviceFee
        );

        const actualTotal = await summary.getDisplayedTotal();

        assertions.assertEqual(actualTotal, expectedTotal,
            `TOTAL MISMATCH: The UI total (${actualTotal}) does not match the calculated total (${expectedTotal})`
        );
    });

    test('Should complete reservation successfully for Double room and validate booking details', async ({ summary, confirm, assertions }) => {

        const type = 'Single';

        await bookingFlow.searchAndSelectRoom(
            testData.checkIn,
            testData.checkOut,
            type
        );

        await summary.clickReserveNowBtnButton();
        const statusCode = await reservationFlow.submitReservationAndReturnStatus(guestData);

        const actualCheckIn = await confirm.getCheckInDate();
        const actualCheckOut = await confirm.getCheckOutDate();
        const actualConfirmationMessage = await confirm.getConfirmationMessage();

        const expectedCheckIn = await confirm.formatDateForConfirmation(testData.checkIn);

        const expectedCheckOut = await confirm.formatDateForConfirmation(testData.checkOut);

        assertions.assertEqual(actualCheckIn, expectedCheckIn,
            `CHECK-IN DATE ERROR: Expected [${expectedCheckIn}] but UI shows [${actualCheckIn}]`);
        assertions.assertEqual(actualCheckOut, expectedCheckOut,
            `CHECK-OUT DATE ERROR: Expected [${expectedCheckOut}] but UI shows [${actualCheckOut}]`);
        assertions.assertEqual(actualConfirmationMessage,guestData.confirmationMessage,
            `MESSAGE ERROR: UI displayed [${actualConfirmationMessage}] instead of [${guestData.confirmationMessage}]`);
        assertions.assertEqual(statusCode, 201,
            `NETWORK ERROR: API returned status [${statusCode}] instead of [201]`);
    });

    test('Should not display Double room in search results after successful reservation', async ({ home, summary, confirm, assertions }) => {

       const type = 'Double';

       await bookingFlow.searchAndSelectRoom(
           testData.checkIn,
           testData.checkOut,
          type
       );

        await summary.clickReserveNowBtnButton();
        await reservationFlow.submitReservation(guestData);
        await confirm.clickReturnHomeButton();
        await bookingFlow.searchRoom(
            testData.checkIn,
            testData.checkOut,

        );

        const isVisible = await home.rooms.isRoomTypeVisible(type);

        assertions.assertFalse(isVisible,
            `AVAILABILITY ERROR: The room type [${type}] is still visible in the list after reservation`);
    });
});