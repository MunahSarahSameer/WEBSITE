# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\specs\navigation.spec.js >> NAVIGATION - Contact page works
- Location: tests\e2e\specs\navigation.spec.js:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('form')
Expected: visible
Error: strict mode violation: locator('form') resolved to 2 elements:
    1) <form method="post" data-kb-events="yes" class="kb-advanced-form" id="kb-adv-form-1846-cpt-id" data-error-message="Please check the highlighted fields and try again.">…</form> aka locator('#kb-adv-form-1846-cpt-id')
    2) <form method="get" role="search" class="search-form" action="https://teesurology.org/">…</form> aka getByText('Search for: SearchSearch')

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('form')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#main"
    - banner [ref=e4]:
      - generic [ref=e8]:
        - generic [ref=e12]:
          - generic [ref=e17]:
            - generic [ref=e18]:
              - generic [ref=e19]: 📍
              - text: 27 Norton Road, TS18 2BW
            - generic [ref=e20]: "|"
            - link "📞 01642 699 066" [ref=e21] [cursor=pointer]:
              - /url: tel:+441642699066
              - generic [ref=e22]: 📞
              - text: 01642 699 066
            - generic [ref=e23]: "|"
            - link "✉️ communications@bestlifeclinic.org" [ref=e24] [cursor=pointer]:
              - /url: mailto:communications@bestlifeclinic.org
              - generic [ref=e25]: ✉️
              - text: communications@bestlifeclinic.org
          - generic [ref=e29]:
            - link "Facebook Facebook" [ref=e30] [cursor=pointer]:
              - /url: https://www.facebook.com/Teesurologyservice
              - img "Facebook" [ref=e32]
              - generic [ref=e34]: Facebook
            - link "X Twitter" [ref=e35] [cursor=pointer]:
              - /url: https://x.com/Teesurology
              - img "X" [ref=e37]
              - generic [ref=e39]: Twitter
        - generic [ref=e43]:
          - link "Tees Urology Tees Urology Specialist Urology Service in Teesside" [ref=e47] [cursor=pointer]:
            - /url: https://teesurology.org/
            - img "Tees Urology" [ref=e48]
            - generic [ref=e49]:
              - paragraph [ref=e50]: Tees Urology
              - paragraph [ref=e51]: Specialist Urology Service in Teesside
          - generic [ref=e52]:
            - navigation "Primary" [ref=e54]:
              - list [ref=e56]:
                - listitem [ref=e57]:
                  - link "Home" [ref=e58] [cursor=pointer]:
                    - /url: https://teesurology.org/
                - listitem [ref=e59]:
                  - link "Conditions" [ref=e60] [cursor=pointer]:
                    - /url: https://teesurology.org/conditions/
                    - generic [ref=e61]:
                      - text: Conditions
                      - img [ref=e64]
                  - button "Child menu of Conditions"
                - listitem [ref=e66]:
                  - link "Treatments" [ref=e67] [cursor=pointer]:
                    - /url: https://teesurology.org/treatments/
                    - generic [ref=e68]:
                      - text: Treatments
                      - img [ref=e71]
                  - button "Child menu of Treatments"
                - listitem [ref=e73]:
                  - link "Contact" [ref=e74] [cursor=pointer]:
                    - /url: https://teesurology.org/contact-us/
                - listitem [ref=e75]:
                  - link "FAQ" [ref=e76] [cursor=pointer]:
                    - /url: https://teesurology.org/faq/
                - listitem [ref=e77]:
                  - link "About Us" [ref=e78] [cursor=pointer]:
                    - /url: https://teesurology.org/about-us/
                - listitem [ref=e79]:
                  - link "Fees" [ref=e80] [cursor=pointer]:
                    - /url: https://teesurology.org/urology-teesside-fees/
                - listitem [ref=e81]:
                  - link "News" [ref=e82] [cursor=pointer]:
                    - /url: https://teesurology.org/news/
            - button "View Search Form" [ref=e85] [cursor=pointer]:
              - img [ref=e88]
            - link "Book Now" [ref=e93] [cursor=pointer]:
              - /url: /contact-us/#booking
    - main [ref=e94]:
      - article [ref=e104]:
        - generic [ref=e106]:
          - generic [ref=e107]:
            - img [ref=e109]
            - generic [ref=e114]:
              - generic [ref=e115]: We are here to help with your inquiries and clinic directions
              - heading "Contact Us" [level=2] [ref=e116]
          - generic [ref=e122]:
            - generic [ref=e126]:
              - img [ref=e132]
              - generic [ref=e135]:
                - heading "Email" [level=6] [ref=e136]
                - paragraph [ref=e137]:
                  - link "communications@bestlifeclinic.org" [ref=e138] [cursor=pointer]:
                    - /url: mailto:communications@bestlifeclinic.org
            - generic [ref=e142]:
              - img [ref=e148]
              - generic [ref=e150]:
                - heading "Call us" [level=6] [ref=e151]
                - paragraph [ref=e152]:
                  - link "01642 699 066" [ref=e153] [cursor=pointer]:
                    - /url: tel:+441642699066
            - generic [ref=e157]:
              - img [ref=e163]
              - generic [ref=e165]:
                - heading "WhatsApp" [level=6] [ref=e166]
                - paragraph [ref=e167]:
                  - link "+447984448243" [ref=e168] [cursor=pointer]:
                    - /url: https://wa.me/07984448243
            - generic [ref=e172]:
              - img [ref=e178]
              - generic [ref=e182]:
                - heading "Address" [level=6] [ref=e183]
                - paragraph [ref=e184]:
                  - link "27 Norton road, Stockton on Tees" [ref=e185] [cursor=pointer]:
                    - /url: https://maps.app.goo.gl/AVCNaBWfcAaetLfv7
                  - text: TS18 2BW
          - generic [ref=e188]:
            - generic [ref=e192]:
              - generic [ref=e196]:
                - generic [ref=e197]:
                  - generic [ref=e198]: First Name*
                  - textbox "First Name*" [ref=e199]:
                    - /placeholder: ""
                - generic [ref=e200]:
                  - generic [ref=e201]: Last Name*
                  - textbox "Last Name*" [ref=e202]:
                    - /placeholder: ""
                - generic [ref=e203]:
                  - generic [ref=e204]: Email*
                  - textbox "Email*" [ref=e205]:
                    - /placeholder: ""
                - generic [ref=e206]:
                  - generic [ref=e207]: Contact No*
                  - textbox "Contact No*" [ref=e208]:
                    - /placeholder: ""
                - generic [ref=e209]:
                  - generic [ref=e210]: Choose Preferred Day*
                  - combobox "Choose Preferred Day*" [ref=e211]:
                    - option "Monday" [selected]
                    - option "Tuesday Afternoon"
                    - option "Thursday afternoons"
                - generic [ref=e212]:
                  - generic [ref=e213]: Message*
                  - textbox "Message*" [ref=e214]:
                    - /placeholder: Briefly describe your visit...
              - button "Send a Request" [ref=e216] [cursor=pointer]:
                - generic [ref=e217]: Send a Request
            - generic [ref=e219]:
              - heading "Clinic Availability" [level=2] [ref=e220]
              - list [ref=e222]:
                - listitem [ref=e223]:
                  - img [ref=e225]
                  - generic [ref=e228]:
                    - strong [ref=e229]: "Monday:"
                    - text: Morning & Early Afternoon slots
                - listitem [ref=e230]:
                  - img [ref=e232]
                  - generic [ref=e235]:
                    - strong [ref=e236]: "Tuesday:"
                    - text: Afternoon slots
                - listitem [ref=e237]:
                  - img [ref=e239]
                  - generic [ref=e242]:
                    - strong [ref=e243]: "Thursday:"
                    - text: Afternoon slots
              - heading "Location" [level=2] [ref=e244]
              - paragraph [ref=e245]:
                - strong [ref=e246]: Best Life Clinic
                - text: 27 Norton Road, Stockton, TS18 2BW. For any enquiries, please Contact Tees Urology.
              - paragraph [ref=e247]:
                - emphasis [ref=e248]: Free parking may be available near the clinic for private patients
              - generic [ref=e250]:
                - generic [ref=e251]: "Socials:"
                - generic [ref=e252]:
                  - link [ref=e254] [cursor=pointer]:
                    - /url: https://www.facebook.com/Teesurologyservice
                    - img [ref=e256]
                  - link [ref=e259] [cursor=pointer]:
                    - /url: https://x.com/Teesurology
                    - img [ref=e261]
          - generic [ref=e266]:
            - heading "Find Us" [level=2] [ref=e267]
            - iframe [ref=e269]:
              
    - contentinfo [ref=e270]:
      - generic [ref=e271]:
        - generic [ref=e275]:
          - generic [ref=e276]:
            - figure [ref=e286]
            - paragraph [ref=e290]:
              - text: "Tees Urology & Best Life Microsurgery are trading names of Best Life Healthcare Ltd which is a registered company in England & Wales:"
              - text: Company no. 06711746
          - generic [ref=e299]:
            - link "CQC logo" [ref=e300] [cursor=pointer]:
              - /url: https://www.cqc.org.uk?referer=widget3
              - img "CQC logo" [ref=e301]
            - generic [ref=e302]:
              - generic [ref=e303]: Best Life Clinic
              - generic [ref=e304]:
                - strong [ref=e306]: CQC overall rating
                - text: Good
                - generic [ref=e307]: 20 July 2021
                - link "See the report" [ref=e309] [cursor=pointer]:
                  - /url: https://www.cqc.org.uk/location/1-2711285000?referer=widget3
        - paragraph [ref=e318]: "© 2026 Tees Urology. Reg No: 06711746. Registered in England & Wales"
  - link [ref=e319] [cursor=pointer]:
    - /url: "#wrapper"
    - generic:
      - img
  - button "Scroll to top" [ref=e320] [cursor=pointer]:
    - generic:
      - img
  - status [ref=e321]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('NAVIGATION - Contact page works', async ({ page }) => {
  4  |   await page.goto('/');
  5  | 
  6  |   await page.getByRole('link', { name: /contact/i }).click();
  7  | 
  8  |   await page.waitForURL('**/contact-us/**');
  9  | 
  10 |   await expect(page).toHaveURL(/contact-us/);
  11 | 
> 12 |   await expect(page.locator('form')).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
  13 | });
```