export class HomePage {
  constructor(page) {
    this.page = page;
    this.contactLink = page.getByRole('link', { name: /contact/i });
  }

  async open() {
    await this.page.goto('/');
  }

  async goToContact() {
    await this.contactLink.click();
  }
}