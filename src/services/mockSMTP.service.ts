import { Injectable } from "@nestjs/common";

@Injectable()
export class MockSMTPService {

  sendTo(email: string) {
    console.log(`Sending Mail to ${email} regarding new matches`);
    return Promise.resolve();
  }
};
