import { expect, type Locator, type Page } from "@playwright/test"
import { Logger } from "../../utils/logger"

class EventHubPage {

   private readonly usernameInput: Locator;
   private readonly passwordInput: Locator;
   private readonly signInButton: Locator;
   private readonly adminLink: Locator;
   private readonly eventLink: Locator;
   private logger: Logger;

   //New Event 
   private readonly eventTitle: Locator;
   private readonly eventDescription: Locator;
   private readonly eventCity: Locator;
   private readonly eventVenue: Locator;
   private readonly eventDateTimeInput: Locator;
   private readonly eventPrice: Locator;
   private readonly eventSeat: Locator;
   private readonly clickAddEvent: Locator;
   private readonly eventSucessMessage: Locator;

   //Book Event
   private readonly bookFullName: Locator;
   private readonly bookEmail: Locator;
   private readonly bookPhoneNumber: Locator;
   private readonly confirmBooking: Locator;
   private readonly bookingSuccess: Locator;
   private readonly bookingSuccessRefNumber: Locator;
   private readonly viewBookingDetails: Locator;
   private readonly getViewBookingCard: Locator;
   private readonly filterViewBookingRefNumber: Locator;

   //Stable
   private readonly eventCard: Locator;
   private readonly getAddedEvent: Locator;
   private readonly ticketCount: Locator;


   constructor(private readonly page: Page) {
      this.logger = new Logger("EventHubPage");

      this.usernameInput = this.page.getByLabel("Email");
      this.passwordInput = this.page.getByLabel("Password");
      this.signInButton = this.page.locator("#login-btn");
      this.adminLink = this.page.getByRole('button', { name: "Admin" });
      this.eventLink = this.page.getByRole("navigation").getByRole('link', { name: "Events" })

      this.eventTitle = this.page.locator("#event-title-input");
      this.eventDescription = this.page.locator("#admin-event-form textarea");
      this.eventCity = this.page.getByLabel("City");
      this.eventVenue = this.page.getByLabel("Venue");
      this.eventDateTimeInput = this.page.getByLabel("Event Date & Time");
      this.eventPrice = this.page.getByLabel("Price ($)");
      this.eventSeat = this.page.getByLabel("Total Seats");
      this.clickAddEvent = this.page.locator("#add-event-btn");
      this.eventSucessMessage = this.page.getByText("Event created!");


      this.eventCard = this.page.locator("article");
      this.getAddedEvent = this.page.locator("article");

      //
      this.ticketCount = this.page.locator("#ticket-count");
      this.bookFullName = this.page.getByLabel("Full Name");
      this.bookEmail = this.page.locator("#customer-email");
      this.bookPhoneNumber = this.page.getByPlaceholder("+91 98765 43210");
      this.confirmBooking = this.page.locator(".confirm-booking-btn");
      this.bookingSuccess = this.page.locator("div h3").first();
      this.bookingSuccessRefNumber = this.page.locator(".booking-ref");
      this.viewBookingDetails = this.page.getByRole('button', { name: "View My Bookings" });
      this.getViewBookingCard = this.page.locator("#booking-card");
      this.filterViewBookingRefNumber = this.page.locator(".booking-ref");

   }

   async pageOpen(url: string) {
      try {
         this.logger.info(`Navigating to URL`, { url });
         await this.page.goto(url);
         this.logger.pass(`Successfully navigated to URL`, { url });
      } catch (error) {
         this.logger.error(`Failed to navigate to URL`, { url, error: String(error) });
         throw error;
      }
   }

   async login(userName: string, password: string) {
      try {
         this.logger.info(`Attempting login`, { userName });
         await this.usernameInput.fill(userName);
         this.logger.debug(`Email filled`, { userName });

         await this.passwordInput.fill(password);
         this.logger.debug(`Password filled`);

         await this.signInButton.click();
         this.logger.pass(`Login successful`, { userName });
      } catch (error) {
         this.logger.error(`Login failed`, { userName, error: String(error) });
         await this.logger.captureScreenshot(this.page, "login-failure");
         throw error;
      }
   }

   async clickAdminLink(subAdminLink: string) {
      await this.adminLink.click();
      await this.page.getByRole("navigation").getByRole('link', { name: subAdminLink }).click();
   }

   async getUniqueTitle(title: string) {
      return `${title} ${Date.now()}`;
   }

   futureDateValue(): string {
      const date = new Date();

      date.setDate(date.getDate() + 7);

      return date.toISOString().slice(0, 16);
   }

   async createNewEvent(title: string,
      description: string, city: string, venue: string,
      dateTime: string, price: string, seats: string) {
      try {
         this.logger.info(`Creating new event`, { title, city, venue, price, seats });

         await this.eventTitle.fill(title);
         await this.eventDescription.fill(description);
         await this.eventCity.fill(city);
         await this.eventVenue.fill(venue);
         await this.eventDateTimeInput.fill(dateTime);
         await this.eventPrice.fill(price);
         await this.eventSeat.fill(seats);

         this.logger.debug(`All event fields filled`);

         await this.clickAddEvent.click();
         this.logger.pass(`Event created successfully`, { title });
      } catch (error) {
         this.logger.error(`Failed to create event`, { title, error: String(error) });
         await this.logger.captureScreenshot(this.page, "create-event-failure");
         throw error;
      }
   }

   async eventCreateSucess() {
      await this.eventSucessMessage.isVisible();
   }

   async navigateToEvent() {
      await this.eventLink.click();
   }

   async locateFirstCard() {
      await this.eventCard.first().isVisible();
   }

   async checkIfEventAdded(addedEvent: string) {
      const addedEventLocator = this.getAddedEvent
         .filter({ hasText: addedEvent })
         .first();

      await expect(addedEventLocator).toBeVisible({
         timeout: 10000
      });
   }

   async getSeatAtEvent(title: string, seat: string) {
      const allEventValue = await this.getAddedEvent.filter({ hasText: title })
      console.log("abc " + await allEventValue.textContent());

      const seatValue = await allEventValue.getByText(seat + " " + "seats available").textContent();
      return Number(
         seatValue?.match(/\d+/)?.[0]);
   }

   async getSeatCount(title: string, seat: string) {
      const allEventValue = await this.getAddedEvent.filter({ hasText: title })
      console.log("abc " + await allEventValue.textContent());

      const seatValue = await allEventValue.getByText(seat + " " + "seats available").textContent();
      console.log("seatValue ", seatValue);
      await expect(seatValue).toContain(seat);
   }

   async clickEventBook(title: string) {
      const allEventValue = await this.getAddedEvent.filter({ hasText: title });
      await allEventValue.getByText("Book Now").click();
   }

   async getTicketCount(defaultTicketValue: string) {
      await expect(this.ticketCount).toHaveText(defaultTicketValue);
   }

   async fillBookingDetails(fullName: string, emailName: string, phoneNumber: string) {
      try {
         this.logger.info(`Filling booking details`, { fullName, emailName });

         await this.bookFullName.fill(fullName);
         await this.bookEmail.fill(emailName);
         await this.bookPhoneNumber.fill(phoneNumber);

         this.logger.debug(`Booking fields filled, confirming booking`);

         await this.confirmBooking.click();
         this.logger.pass(`Booking confirmed`, { fullName });
      } catch (error) {
         this.logger.error(`Failed to fill booking details`, { fullName, error: String(error) });
         await this.logger.captureScreenshot(this.page, "booking-failure");
         throw error;
      }
   }

   async bookingSuccessText(sucessText: string) {
      await expect(this.bookingSuccess).toHaveText(sucessText);
   }

   async bookingRefNumberText(): Promise<string | null> {
      await expect(this.bookingSuccessRefNumber).toBeVisible();
      return await this.bookingSuccessRefNumber.textContent();
   }

   async naviagteToViewBooking() {
      await this.viewBookingDetails.click();
   }

   async verfiyViewBookingUrl(url: string) {
      await expect(this.page).toHaveURL(url);
   }

   async viewBookingCardVisable() {
      await expect(this.getViewBookingCard.first()).toBeVisible();
   }

   async checkRefNumber(refNumber: string) {
      const bookingCard = this.getViewBookingCard.filter({
         has: this.page.locator(".booking-ref").filter({
            hasText: refNumber
         })
      });
      await expect(bookingCard).toBeVisible();
   }

   async checkBookingTitle(event: string) {
      const bookingCard = this.getViewBookingCard.filter({
         has: this.page.locator("h3").filter({
            hasText: event
         })
      });
      await expect(bookingCard).toContainText(event);
   }
}

export { EventHubPage as eventHubPage }