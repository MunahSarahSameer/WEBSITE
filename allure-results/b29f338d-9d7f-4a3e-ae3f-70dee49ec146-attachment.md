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
              - generic [ref=e180]:
                - heading "Address" [level=6] [ref=e181]
                - paragraph [ref=e182]:
                  - link "27 Norton road, Stockton on Tees" [ref=e183] [cursor=pointer]:
                    - /url: https://maps.app.goo.gl/AVCNaBWfcAaetLfv7
                  - text: TS18 2BW
          - generic [ref=e186]:
            - generic [ref=e190]:
              - generic [ref=e194]:
                - generic [ref=e195]:
                  - generic [ref=e196]: First Name*
                  - textbox "First Name*" [ref=e197]:
                    - /placeholder: ""
                - generic [ref=e198]:
                  - generic [ref=e199]: Last Name*
                  - textbox "Last Name*" [ref=e200]:
                    - /placeholder: ""
                - generic [ref=e201]:
                  - generic [ref=e202]: Email*
                  - textbox "Email*" [ref=e203]:
                    - /placeholder: ""
                - generic [ref=e204]:
                  - generic [ref=e205]: Contact No*
                  - textbox "Contact No*" [ref=e206]:
                    - /placeholder: ""
                - generic [ref=e207]:
                  - generic [ref=e208]: Choose Preferred Day*
                  - combobox "Choose Preferred Day*" [ref=e209]:
                    - option "Monday" [selected]
                    - option "Tuesday Afternoon"
                    - option "Thursday afternoons"
                - generic [ref=e210]:
                  - generic [ref=e211]: Message*
                  - textbox "Message*" [ref=e212]:
                    - /placeholder: Briefly describe your visit...
              - button "Send a Request" [ref=e214] [cursor=pointer]:
                - generic [ref=e215]: Send a Request
            - generic [ref=e217]:
              - heading "Clinic Availability" [level=2] [ref=e218]
              - list [ref=e220]:
                - listitem [ref=e221]:
                  - img [ref=e223]
                  - generic [ref=e226]:
                    - strong [ref=e227]: "Monday:"
                    - text: Morning & Early Afternoon slots
                - listitem [ref=e228]:
                  - img [ref=e230]
                  - generic [ref=e233]:
                    - strong [ref=e234]: "Tuesday:"
                    - text: Afternoon slots
                - listitem [ref=e235]:
                  - img [ref=e237]
                  - generic [ref=e240]:
                    - strong [ref=e241]: "Thursday:"
                    - text: Afternoon slots
              - heading "Location" [level=2] [ref=e242]
              - paragraph [ref=e243]:
                - strong [ref=e244]: Best Life Clinic
                - text: 27 Norton Road, Stockton, TS18 2BW. For any enquiries, please Contact Tees Urology.
              - paragraph [ref=e245]:
                - emphasis [ref=e246]: Free parking may be available near the clinic for private patients
              - generic [ref=e248]:
                - generic [ref=e249]: "Socials:"
                - generic [ref=e250]:
                  - link [ref=e252] [cursor=pointer]:
                    - /url: https://www.facebook.com/Teesurologyservice
                    - img [ref=e254]
                  - link [ref=e257] [cursor=pointer]:
                    - /url: https://x.com/Teesurology
                    - img [ref=e259]
          - generic [ref=e264]:
            - heading "Find Us" [level=2] [ref=e265]
            - iframe [ref=e267]:
              
    - contentinfo [ref=e268]:
      - generic [ref=e269]:
        - generic [ref=e273]:
          - generic [ref=e274]:
            - figure [ref=e284]
            - paragraph [ref=e288]:
              - text: "Tees Urology & Best Life Microsurgery are trading names of Best Life Healthcare Ltd which is a registered company in England & Wales:"
              - text: Company no. 06711746
          - generic [ref=e297]:
            - link "CQC logo" [ref=e298] [cursor=pointer]:
              - /url: https://www.cqc.org.uk?referer=widget3
              - img "CQC logo" [ref=e299]
            - generic [ref=e300]:
              - generic [ref=e301]: Best Life Clinic
              - generic [ref=e302]:
                - strong [ref=e304]: CQC overall rating
                - text: Good
                - generic [ref=e305]: 20 July 2021
                - link "See the report" [ref=e307] [cursor=pointer]:
                  - /url: https://www.cqc.org.uk/location/1-2711285000?referer=widget3
        - paragraph [ref=e316]: "© 2026 Tees Urology. Reg No: 06711746. Registered in England & Wales"
  - link [ref=e317] [cursor=pointer]:
    - /url: "#wrapper"
    - generic:
      - img
  - button "Scroll to top" [ref=e318] [cursor=pointer]:
    - generic:
      - img
  - status [ref=e319]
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