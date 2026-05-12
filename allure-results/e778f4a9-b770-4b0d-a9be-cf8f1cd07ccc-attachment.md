# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\forms\contact.spec.js >> User journey - contact form
- Location: tests\e2e\forms\contact.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="name"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3]:
      - /url: "#main"
    - banner [ref=e4]:
      - generic [ref=e12]:
        - link "Tees Urology Tees Urology Specialist Urology Service in Teesside" [ref=e16]:
          - /url: https://teesurology.org/
          - img "Tees Urology" [ref=e17]
          - generic [ref=e18]:
            - generic [ref=e19]: Tees Urology
            - generic [ref=e20]: Specialist Urology Service in Teesside
        - button "Open menu" [ref=e24] [cursor=pointer]:
          - img [ref=e27]
    - main [ref=e29]:
      - article [ref=e39]:
        - generic [ref=e41]:
          - generic [ref=e42]:
            - img [ref=e44]
            - generic [ref=e49]:
              - generic [ref=e50]: We are here to help with your inquiries and clinic directions
              - heading "Contact Us" [level=2] [ref=e51]
          - generic [ref=e57]:
            - generic [ref=e61]:
              - img [ref=e67]
              - generic [ref=e70]:
                - heading "Email" [level=6] [ref=e71]
                - paragraph [ref=e72]:
                  - link "communications@bestlifeclinic.org" [ref=e73]:
                    - /url: mailto:communications@bestlifeclinic.org
            - generic [ref=e77]:
              - img [ref=e83]
              - generic [ref=e85]:
                - heading "Call us" [level=6] [ref=e86]
                - paragraph [ref=e87]:
                  - link "01642 699 066" [ref=e88]:
                    - /url: tel:+441642699066
            - generic [ref=e92]:
              - img [ref=e98]
              - generic [ref=e100]:
                - heading "WhatsApp" [level=6] [ref=e101]
                - paragraph [ref=e102]:
                  - link "+447984448243" [ref=e103]:
                    - /url: https://wa.me/07984448243
            - generic [ref=e107]:
              - img [ref=e113]
              - generic [ref=e115]:
                - heading "Address" [level=6] [ref=e116]
                - paragraph [ref=e117]:
                  - link "27 Norton road, Stockton on Tees" [ref=e118]:
                    - /url: https://maps.app.goo.gl/AVCNaBWfcAaetLfv7
                  - text: TS18 2BW
          - generic [ref=e121]:
            - generic [ref=e125]:
              - generic [ref=e129]:
                - generic [ref=e130]:
                  - generic [ref=e131]: First Name*
                  - textbox "First Name*" [ref=e132]:
                    - /placeholder: ""
                - generic [ref=e133]:
                  - generic [ref=e134]: Last Name*
                  - textbox "Last Name*" [ref=e135]:
                    - /placeholder: ""
                - generic [ref=e136]:
                  - generic [ref=e137]: Email*
                  - textbox "Email*" [ref=e138]:
                    - /placeholder: ""
                - generic [ref=e139]:
                  - generic [ref=e140]: Contact No*
                  - textbox "Contact No*" [ref=e141]:
                    - /placeholder: ""
                - generic [ref=e142]:
                  - generic [ref=e143]: Choose Preferred Day*
                  - combobox "Choose Preferred Day*" [ref=e144]:
                    - option "Monday" [selected]
                    - option "Tuesday Afternoon"
                    - option "Thursday afternoons"
                - generic [ref=e145]:
                  - generic [ref=e146]: Message*
                  - textbox "Message*" [ref=e147]:
                    - /placeholder: Briefly describe your visit...
              - button "Send a Request" [ref=e149] [cursor=pointer]:
                - generic [ref=e150]: Send a Request
            - generic [ref=e152]:
              - heading "Clinic Availability" [level=2] [ref=e153]
              - list [ref=e155]:
                - listitem [ref=e156]:
                  - img [ref=e158]
                  - generic [ref=e161]:
                    - strong [ref=e162]: "Monday:"
                    - text: Morning & Early Afternoon slots
                - listitem [ref=e163]:
                  - img [ref=e165]
                  - generic [ref=e168]:
                    - strong [ref=e169]: "Tuesday:"
                    - text: Afternoon slots
                - listitem [ref=e170]:
                  - img [ref=e172]
                  - generic [ref=e175]:
                    - strong [ref=e176]: "Thursday:"
                    - text: Afternoon slots
              - heading "Location" [level=2] [ref=e177]
              - paragraph [ref=e178]:
                - strong [ref=e179]: Best Life Clinic
                - text: 27 Norton Road, Stockton, TS18 2BW. For any enquiries, please Contact Tees Urology.
              - paragraph [ref=e180]:
                - emphasis [ref=e181]: Free parking may be available near the clinic for private patients
              - generic [ref=e183]:
                - generic [ref=e184]: "Socials:"
                - generic [ref=e185]:
                  - link [ref=e187]:
                    - /url: https://www.facebook.com/Teesurologyservice
                    - img [ref=e189]
                  - link [ref=e192]:
                    - /url: https://x.com/Teesurology
                    - img [ref=e194]
          - generic [ref=e199]:
            - heading "Find Us" [level=2] [ref=e200]
            - iframe [ref=e202]
    - contentinfo [ref=e203]:
      - generic [ref=e204]:
        - generic [ref=e208]:
          - generic [ref=e209]:
            - figure [ref=e219]
            - paragraph [ref=e223]:
              - text: "Tees Urology & Best Life Microsurgery are trading names of Best Life Healthcare Ltd which is a registered company in England & Wales:"
              - text: Company no. 06711746
          - generic [ref=e232]:
            - link "CQC logo" [ref=e233] [cursor=pointer]:
              - /url: https://www.cqc.org.uk?referer=widget3
              - img "CQC logo" [ref=e234]
            - generic [ref=e235]:
              - generic [ref=e236]: Best Life Clinic
              - generic [ref=e237]:
                - strong [ref=e239]: CQC overall rating
                - text: Good
                - generic [ref=e240]: 20 July 2021
                - link "See the report" [ref=e242] [cursor=pointer]:
                  - /url: https://www.cqc.org.uk/location/1-2711285000?referer=widget3
        - paragraph [ref=e251]: "© 2026 Tees Urology. Reg No: 06711746. Registered in England & Wales"
  - status [ref=e252]
  - generic [ref=e255] [cursor=pointer]: Hi! What can I help you with?
  - button "chat-button" [ref=e256] [cursor=pointer]:
    - img [ref=e258]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('User journey - contact form', async ({ page }) => {
  4  |   await page.goto('/contact-us');
  5  | 
> 6  |   await page.fill('input[name="name"]', 'QA User');
     |              ^ Error: page.fill: Test timeout of 30000ms exceeded.
  7  |   await page.fill('input[name="email"]', 'qa@test.com');
  8  | 
  9  |   await page.click('button[type="submit"]');
  10 | 
  11 |   await expect(page).toHaveURL(/thank|success/);
  12 | });
```