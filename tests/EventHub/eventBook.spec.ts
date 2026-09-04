import { expect, test } from "@playwright/test";
import { eventHubPage } from "../../pageObject/EventHubPage/eventHubPage";
import { eventHubTestData } from "../../testData/eventHubTestData/eventHubTestData";
import { personalDetailsTestData } from "../../testData/personalDetailsTestData";

const bookingDetails = personalDetailsTestData.validUser;
const fullBookingName = bookingDetails.firstName + " " + bookingDetails.lastName;

test("Create event, book a seat, and verify count decreases by 1", async ({ page }) => {

    const eventHub_Page = new eventHubPage(page);

    await eventHub_Page.pageOpen(eventHubTestData.url);

    const eventTitle =
        await eventHub_Page.getUniqueTitle(eventHubTestData.title);

    const futureDate =
        eventHub_Page.futureDateValue();


    await eventHub_Page.login(eventHubTestData.email, eventHubTestData.password);
    await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();

    await eventHub_Page.clickAdminLink(eventHubTestData.mangeEvent);

    await eventHub_Page.createNewEvent(eventTitle, eventHubTestData.description, eventHubTestData.city, eventHubTestData.venue, futureDate, eventHubTestData.price, eventHubTestData.seats);

    await eventHub_Page.eventCreateSucess();

    await eventHub_Page.navigateToEvent();

    await eventHub_Page.locateFirstCard();

    await eventHub_Page.checkIfEventAdded(eventTitle);

    const value = await eventHub_Page.getSeatAtEvent(eventTitle, eventHubTestData.seats);
    console.log("value " + value);

    await eventHub_Page.clickEventBook(eventTitle);

    await eventHub_Page.getTicketCount("1");

    await eventHub_Page.fillBookingDetails(fullBookingName, eventHubTestData.email, bookingDetails.phone);

    await eventHub_Page.bookingSuccessText(eventHubTestData.successText);

    const refNumber = await eventHub_Page.bookingRefNumberText() ?? "";

    await eventHub_Page.naviagteToViewBooking();

    await eventHub_Page.verfiyViewBookingUrl(eventHubTestData.bookingUrl);

    await eventHub_Page.viewBookingCardVisable();

    await eventHub_Page.checkRefNumber(refNumber);

    await eventHub_Page.checkBookingTitle(eventTitle);

    await eventHub_Page.navigateToEvent();
    await eventHub_Page.locateFirstCard();

    const getSeatCount = (value - 1).toString()
    await eventHub_Page.getSeatCount(eventTitle, getSeatCount);


});
