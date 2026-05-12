# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility\accessibility.spec.js >> Accessibility full scan
- Location: tests\accessibility\accessibility.spec.js:4:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -   1
+ Received  + 476

- Array []
+ Array [
+   Object {
+     "description": "Ensure ARIA attributes are not prohibited for an element's role",
+     "help": "Elements must only use permitted ARIA attributes",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/aria-prohibited-attr?application=playwright",
+     "id": "aria-prohibited-attr",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [],
+         "failureSummary": "Fix all of the following:
+   aria-label attribute cannot be used on a div with no valid role attribute.",
+         "html": "<div class=\"html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-large-width-mode\" tabindex=\"\" id=\"movie_player\" data-version=\"/s/player/8fb635c2/player_embed_es6.vflset/en_US/base.js\" aria-label=\"YouTube Video Player\">",
+         "impact": "serious",
+         "none": Array [
+           Object {
+             "data": Object {
+               "messageKey": "noRoleSingular",
+               "nodeName": "div",
+               "prohibited": Array [
+                 "aria-label",
+               ],
+               "role": null,
+             },
+             "id": "aria-prohibited-attr",
+             "impact": "serious",
+             "message": "aria-label attribute cannot be used on a div with no valid role attribute.",
+             "relatedNodes": Array [],
+           },
+         ],
+         "target": Array [
+           ".tu-video-iframe",
+           "#movie_player",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.aria",
+       "wcag2a",
+       "wcag412",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "RGAAv4",
+       "RGAA-7.1.1",
+     ],
+   },
+   Object {
+     "description": "Ensure buttons have discernible text",
+     "help": "Buttons must have discernible text",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/button-name?application=playwright",
+     "id": "button-name",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "button-has-visible-text",
+             "impact": "critical",
+             "message": "Element does not have inner text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have inner text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<button class=\"ytmVideoInfoLink ytmVideoInfoChannelAvatar\"><img alt=\"thumbnail-image\" class=\"ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill\"></button>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           ".tu-video-iframe",
+           ".ytmVideoInfoChannelAvatar",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.name-role-value",
+       "wcag2a",
+       "wcag412",
+       "section508",
+       "section508.22.a",
+       "TTv5",
+       "TT6.a",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "ACT",
+       "RGAAv4",
+       "RGAA-11.9.1",
+     ],
+   },
+   Object {
+     "description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds",
+     "help": "Elements must meet minimum color contrast ratio thresholds",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/color-contrast?application=playwright",
+     "id": "color-contrast",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#c9a84c",
+               "contrastRatio": 2.28,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.28 (foreground color: #ffffff, background color: #c9a84c, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<a href=\"/contact-us/#booking\" target=\"_self\" class=\"button header-button button-size-large button-style-filled\">Book Now</a>",
+                 "target": Array [
+                   ".header-button",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.28 (foreground color: #ffffff, background color: #c9a84c, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"/contact-us/#booking\" target=\"_self\" class=\"button header-button button-size-large button-style-filled\">Book Now</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".header-button",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#c9a84c",
+               "contrastRatio": 2.28,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.28 (foreground color: #ffffff, background color: #c9a84c, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<a class=\"kb-button kt-button button kb-btn1660_b52e24-91 kt-btn-size-standard kt-btn-width-type-auto kb-btn-global-fill  kt-btn-has-text-true kt-btn-has-svg-false  wp-block-kadence-singlebtn\" href=\"/contact-urology-teesside/#booking\">",
+                 "target": Array [
+                   ".kb-btn1660_b52e24-91",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.28 (foreground color: #ffffff, background color: #c9a84c, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"kt-btn-inner-text\">Book a Private Consultation</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".kb-btn1660_b52e24-91 > .kt-btn-inner-text",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#0a1628",
+               "contrastRatio": 4.48,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#787f89",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 4.48 (foreground color: #787f89, background color: #0a1628, font size: 8.4pt (11.2px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"tu-vr-panel\">",
+                 "target": Array [
+                   ".tu-vr-panel",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 4.48 (foreground color: #787f89, background color: #0a1628, font size: 8.4pt (11.2px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"tu-vr-suture-label\">Suture used</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".tu-vr-suture-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#0a1628",
+               "contrastRatio": 2.68,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#545c69",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.68 (foreground color: #545c69, background color: #0a1628, font size: 8.4pt (11.2px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"tu-vr-panel\">",
+                 "target": Array [
+                   ".tu-vr-panel",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.68 (foreground color: #545c69, background color: #0a1628, font size: 8.4pt (11.2px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<div class=\"tu-vr-suture-divider\">vs</div>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".tu-vr-suture-divider",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#0a1628",
+               "contrastRatio": 4.48,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#787f89",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 4.48 (foreground color: #787f89, background color: #0a1628, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"tu-vr-panel\">",
+                 "target": Array [
+                   ".tu-vr-panel",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 4.48 (foreground color: #787f89, background color: #0a1628, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"tu-vr-suture-note\">Finer than a human hair — the difference between a good outcome and the best possible outcome.</p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".tu-vr-suture-note",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f8f5f0",
+               "contrastRatio": 4.44,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6b7280",
+               "fontSize": "9.8pt (13.12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 4.44 (foreground color: #6b7280, background color: #f8f5f0, font size: 9.8pt (13.12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<section class=\"tu-vr-banner\">",
+                 "target": Array [
+                   ".tu-vr-banner",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 4.44 (foreground color: #6b7280, background color: #f8f5f0, font size: 9.8pt (13.12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"tu-vr-price-note\">First-time reversal from <strong>£4,100</strong> · Redo reversal from <strong>£4,600</strong> · All-inclusive consultant fees</p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".tu-vr-price-note",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e8c97a",
+               "contrastRatio": 1.6,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.6 (foreground color: #ffffff, background color: #e8c97a, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<a class=\"kb-button kt-button button kb-btn1660_6ff193-ab kt-btn-size-standard kt-btn-width-type-auto kb-btn-global-fill  kt-btn-has-text-true kt-btn-has-svg-false  wp-block-kadence-singlebtn\" href=\"/conditions/\"><span class=\"kt-btn-inner-text\">View All Conditions</span></a>",
+                 "target": Array [
+                   ".kb-btn1660_6ff193-ab",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.6 (foreground color: #ffffff, background color: #e8c97a, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"kt-btn-inner-text\">View All Conditions</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".kb-btn1660_6ff193-ab > .kt-btn-inner-text",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.color",
+       "wcag2aa",
+       "wcag143",
+       "TTv5",
+       "TT13.c",
+       "EN-301-549",
+       "EN-9.1.4.3",
+       "ACT",
+       "RGAAv4",
+       "RGAA-3.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure <iframe> and <frame> elements have an accessible name",
+     "help": "Frames must have an accessible name",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/frame-title?application=playwright",
+     "id": "frame-title",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "serious",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "serious",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "serious",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "serious",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has no title attribute
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<iframe id=\"0214o6ma\" class=\"doctify-widget\" src=\"https://www.doctify....\" width=\"100%\" frameborder=\"0\" scrolling=\"no\" name=\"average-carousel-rat...\" style=\"height: 291px;\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#\\30 214o6ma",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.text-alternatives",
+       "wcag2a",
+       "wcag412",
+       "section508",
+       "section508.22.i",
+       "TTv5",
+       "TT12.d",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "RGAAv4",
+       "RGAA-2.1.1",
+     ],
+   },
+ ]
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
      - article [ref=e99]:
        - generic [ref=e101]:
          - generic [ref=e104]:
            - generic [ref=e106]:
              - paragraph [ref=e108]:
                - generic [ref=e109]: ●
                - text: CQC REGISTERED
                - generic [ref=e110]: ·
                - text: CONSULTANT-LED CARE
              - heading "Expert Urology Care in Teesside Available Within Days" [level=1] [ref=e111]:
                - text: Expert Urology Care in
                - mark [ref=e112]: Teesside
                - text: Available Within Days
              - link "Book a Private Consultation" [ref=e114] [cursor=pointer]:
                - /url: /contact-urology-teesside/#booking
              - generic [ref=e115]:
                - generic [ref=e116]:
                  - generic [ref=e117]: "7"
                  - generic [ref=e118]:
                    - text: Days to First
                    - generic [ref=e119]: Consultation
                - generic [ref=e120]:
                  - generic [ref=e121]: 4+
                  - generic [ref=e122]:
                    - text: Weeks to Surgical
                    - generic [ref=e123]: Availability
                - generic [ref=e124]:
                  - generic [ref=e125]: UK
                  - generic [ref=e126]:
                    - text: Wide Specialist
                    - generic [ref=e127]: Referral Hub
            - generic [ref=e131]:
              - generic [ref=e133]:
                - figure [ref=e136]
                - generic [ref=e138]:
                  - heading "Mr. Manohar Jesuraj" [level=5] [ref=e139]
                  - paragraph [ref=e140]:
                    - text: Consultant Urological Surgeon
                    - mark [ref=e141]: FRCS Urol · FEBU · Dip ClinEd
              - separator [ref=e144]
              - generic [ref=e145]:
                - generic [ref=e146]:
                  - generic [ref=e148]: 🔬
                  - paragraph [ref=e149]: Gold Standard Microsurgical Vasectomy Reversal
                - generic [ref=e150]:
                  - generic [ref=e152]: 🩺
                  - paragraph [ref=e153]: General & Female Urology
                - generic [ref=e154]:
                  - generic [ref=e156]: ⚡
                  - paragraph [ref=e157]: Robotic Aquablation for Prostate Enlargement
                - generic [ref=e158]:
                  - generic [ref=e160]: 🏥
                  - paragraph [ref=e161]: Urodynamics & Incontinence Treatment
          - generic [ref=e163]:
            - list [ref=e167]:
              - listitem [ref=e168]:
                - img [ref=e170]
                - generic [ref=e172]: CQC Registered Practice
            - list [ref=e176]:
              - listitem [ref=e177]:
                - img [ref=e179]
                - generic [ref=e181]: Consultant-Delivered Care
            - list [ref=e185]:
              - listitem [ref=e186]:
                - img [ref=e188]
                - generic [ref=e190]: Appointment Within Days
            - list [ref=e194]:
              - listitem [ref=e195]:
                - img [ref=e197]
                - generic [ref=e199]: Insurance Recognised Fees
            - list [ref=e203]:
              - listitem [ref=e204]:
                - img [ref=e206]
                - generic [ref=e208]: Unique UK Microsurgery
          - generic [ref=e212]:
            - heading "Consultant-Led Excellence" [level=2] [ref=e213]
            - list [ref=e215]:
              - listitem [ref=e216]:
                - img [ref=e218]
                - generic [ref=e221]:
                  - strong [ref=e222]: GMC Registered Specialist
                  - text: (No. 4659219)
              - listitem [ref=e223]:
                - img [ref=e225]
                - generic [ref=e228]: Fellow of the Royal College of Surgeons (FRCS)
              - listitem [ref=e229]:
                - img [ref=e231]
                - generic [ref=e234]: Previous NHS Lead Consultant
          - generic [ref=e236]:
            - generic [ref=e237]:
              - generic [ref=e238]:
                - generic [ref=e239]: ★
                - text: Only UK Service Endorsed by Dr Sheldon Marks
              - generic [ref=e240]:
                - generic [ref=e241]:
                  - generic [ref=e242]: 90%+
                  - generic [ref=e243]: Success rate — reversal within 3 years
                - generic [ref=e244]:
                  - generic [ref=e245]: 10x–25x
                  - generic [ref=e246]: Zeiss microscope magnification
                - generic [ref=e247]:
                  - generic [ref=e248]: 4hrs
                  - generic [ref=e249]: Dedicated 4 hours surgical slot per patient
                - generic [ref=e250]:
                  - generic [ref=e251]: "3"
                  - generic [ref=e252]: Precision suture layers — Microdot technique
              - generic [ref=e254]:
                - generic [ref=e255]: Suture used
                - generic [ref=e256]:
                  - generic [ref=e257]:
                    - generic [ref=e258]: 6-0
                    - generic [ref=e259]: Most UK clinics
                  - generic [ref=e260]: vs
                  - generic [ref=e261]:
                    - generic [ref=e262]: 10-0 / 11-0
                    - generic [ref=e263]: Tees Urology
                - paragraph [ref=e264]: Finer than a human hair — the difference between a good outcome and the best possible outcome.
            - generic [ref=e265]:
              - paragraph [ref=e266]: Male Fertility & Microsurgery
              - heading "Gold Standard Microsurgical Vasectomy Reversal" [level=2] [ref=e267]
              - paragraph [ref=e268]: For couples seeking to restore natural fertility after vasectomy — or men suffering from post-vasectomy scrotal pain — Mr. Jesuraj offers the most advanced microsurgical technique available in the UK. Patients travel from across Britain, Ireland, and internationally for this service.
              - generic [ref=e269]:
                - generic [ref=e270]:
                  - img [ref=e272]
                  - generic [ref=e275]:
                    - strong [ref=e276]: Microdot Multilayer Technique
                    - paragraph [ref=e277]: The world gold standard — developed at Cornell University. Inner mucosal layer connected separately for a leak-proof, patent reconstruction.
                - generic [ref=e278]:
                  - img [ref=e280]
                  - generic [ref=e283]:
                    - strong [ref=e284]: Intra-operative Fluid Analysis
                    - paragraph [ref=e285]: Microscopic examination of vas fluid during surgery to diagnose epididymal blockage (blow-out) and select the right procedure — every time.
                - generic [ref=e286]:
                  - img [ref=e288]
                  - generic [ref=e291]:
                    - strong [ref=e292]: Vasoepididymostomy Capability
                    - paragraph [ref=e293]: If a blow-out is found, Mr. Jesuraj performs the more complex bypass procedure in the same operation at no extra charge — a capability few UK centres offer.
                - generic [ref=e294]:
                  - img [ref=e296]
                  - generic [ref=e299]:
                    - strong [ref=e300]: Microsurgical Treatment for Scrotal Pain
                    - paragraph [ref=e301]: Post-vasectomy pain syndrome and chronic orchalgia treated with the same precision microsurgery — restoring quality of life where other treatments have failed.
              - generic [ref=e302]:
                - generic [ref=e303]: “The only vasectomy reversal service in the UK I would recommend to patients from Europe.”
                - generic [ref=e304]: — Dr Sheldon Marks, International Centre for Vasectomy Reversal, Tucson, Arizona
              - generic [ref=e305]:
                - link "Learn About Vasectomy Reversal" [ref=e306] [cursor=pointer]:
                  - /url: /treatments/vasectomy-reversal/
                  - text: Learn About Vasectomy Reversal
                  - img [ref=e307]
                - link "Book a Consultation" [ref=e309] [cursor=pointer]:
                  - /url: /contact-us/#booking
              - paragraph [ref=e310]:
                - text: First-time reversal from
                - strong [ref=e311]: £4,100
                - text: · Redo reversal from
                - strong [ref=e312]: £4,600
                - text: · All-inclusive consultant fees
          - generic [ref=e314]:
            - generic [ref=e316]:
              - generic [ref=e317]: Our Specialisms
              - heading "Comprehensive Urological Care" [level=2] [ref=e318]
              - paragraph [ref=e319]: From male fertility and prostate health to female urology — consultant-led expertise across every urological specialism, available within days.
            - generic [ref=e321]:
              - generic [ref=e323]:
                - generic [ref=e327]:
                  - figure [ref=e328]:
                    - img "A happy couple celebrating after seeing a positive pregnancy test result in their bedroom." [ref=e330]
                  - generic [ref=e332]:
                    - generic [ref=e334]:
                      - heading "Male Fertility" [level=5] [ref=e335]
                      - paragraph [ref=e336]: Vasectomy reversal, microsurgical reconstruction, and fertility assessment. The only UK service endorsed by Dr Sheldon Marks of ICVR, Arizona
                      - generic [ref=e337]:
                        - link "Vasectomy Reversal" [ref=e338] [cursor=pointer]:
                          - /url: /treatments/vasectomy-reversal/
                        - link "Redo Vasectomy" [ref=e339] [cursor=pointer]:
                          - /url: /treatments/vasectomy-snip-male-sterilisation/
                        - generic [ref=e340]: Fertility Assessment
                    - link "Learn More" [ref=e342] [cursor=pointer]:
                      - /url: /conditions/male-fertility/
                - generic [ref=e344]:
                  - figure [ref=e345]
                  - generic [ref=e348]:
                    - generic [ref=e350]:
                      - heading "Prostate & Bladder" [level=5] [ref=e351]
                      - paragraph [ref=e352]: BPH, prostatitis, PSA concerns, and urinary symptoms. Including Aquablation — advanced treatments with minimal side effects
                      - generic [ref=e353]:
                        - generic [ref=e354]: BPH / Enlargement
                        - link "Aquablation" [ref=e355] [cursor=pointer]:
                          - /url: /treatments/aquablation/
                        - generic [ref=e356]: NICE Approved
                        - link "Robotic Prostate Treatment" [ref=e357] [cursor=pointer]:
                          - /url: /treatments/aquablation/
                    - link "Learn More" [ref=e359] [cursor=pointer]:
                      - /url: /conditions/prostate-bladder/
                - generic [ref=e361]:
                  - figure [ref=e362]
                  - generic [ref=e365]:
                    - generic [ref=e367]:
                      - heading "Scrotal & Andrology" [level=5] [ref=e368]
                      - paragraph [ref=e369]: Scrotal lumps, hydrocele, varicocele, epididymal cysts, erectile dysfunction, and Peyronie’s disease — discreet expert assessment
                      - generic [ref=e370]:
                        - link "Scrotal Surgery" [ref=e371] [cursor=pointer]:
                          - /url: /treatments/scrotal-foreskin-surgery/
                        - link "Erectile Dysfunction" [ref=e372] [cursor=pointer]:
                          - /url: /treatments/erectile-dysfunction/
                        - link "Peyronie’s Disease" [ref=e373] [cursor=pointer]:
                          - /url: /conditions/scrotal-andrology/
                    - link "Learn More" [ref=e375] [cursor=pointer]:
                      - /url: /conditions/scrotal-andrology/
                - generic [ref=e377]:
                  - figure [ref=e378]:
                    - img "Side view of female pressing arms against belly suffering with pain and cramps while sitting on bed against window" [ref=e380]
                  - generic [ref=e382]:
                    - generic [ref=e384]:
                      - heading "Female Urology" [level=5] [ref=e385]
                      - paragraph [ref=e386]: Urinary incontinence, overactive bladder, recurrent UTIs, and urodynamic assessment. Sensitive, specialist care in a private setting
                      - generic [ref=e387]:
                        - generic [ref=e388]: Incontinence
                        - link "Urodynamics" [ref=e389] [cursor=pointer]:
                          - /url: /treatments/urodynamics/
                        - generic [ref=e390]: Overactive Bladder
                    - link "Learn More" [ref=e392] [cursor=pointer]:
                      - /url: /conditions/female-urology/
              - generic [ref=e393]:
                - link "View All Conditions" [ref=e394] [cursor=pointer]:
                  - /url: /conditions/
                - link "View All Treatments" [ref=e395] [cursor=pointer]:
                  - /url: /Treatments/
          - generic [ref=e401]:
            - generic [ref=e402]:
              - generic [ref=e403]: NICE Approved · Available at Ramsay Tees Valley Hospital
              - heading "Aquablation Therapy for Prostate Enlargement" [level=2] [ref=e405]:
                - text: Aquablation Therapy
                - text: for Prostate Enlargement
              - paragraph [ref=e406]: A robotic, heat-free waterjet procedure for benign prostatic hyperplasia (BPH). Aquablation delivers consistently excellent outcomes regardless of prostate size — with significantly lower risk of sexual side effects than traditional surgery.
              - list [ref=e407]:
                - listitem [ref=e408]:
                  - generic [ref=e409]: ✓
                  - generic [ref=e410]:
                    - strong [ref=e411]: No heat
                    - text: — waterjet precision protects surrounding nerves and tissue
                - listitem [ref=e412]:
                  - generic [ref=e413]: ✓
                  - generic [ref=e414]:
                    - strong [ref=e415]: Robotic guidance
                    - text: — ultrasound-mapped, surgeon-controlled precision
                - listitem [ref=e416]:
                  - generic [ref=e417]: ✓
                  - generic [ref=e418]:
                    - strong [ref=e419]: Significantly lower
                    - text: risk of sexual side effects vs TURP
                - listitem [ref=e420]:
                  - generic [ref=e421]: ✓
                  - generic [ref=e422]:
                    - strong [ref=e423]: Effective for all prostate sizes
                    - text: — including large glands
              - link "Learn About Aquablation" [ref=e424] [cursor=pointer]:
                - /url: /aquablation/
                - text: Learn About Aquablation
                - img [ref=e425]
            - generic [ref=e427]:
              - generic [ref=e428]:
                - paragraph [ref=e429]: WATER II Clinical Trial
                - paragraph [ref=e430]: Published outcomes from the landmark Aquablation trial
              - generic [ref=e431]:
                - generic [ref=e432]:
                  - generic [ref=e433]: 96%
                  - generic [ref=e434]: Patient satisfaction rate
                - generic [ref=e435]:
                  - generic [ref=e436]: "2023"
                  - generic [ref=e437]: NICE approved for NHS & private
                - generic [ref=e438]:
                  - generic [ref=e439]: 1hr
                  - generic [ref=e440]: Typical procedure duration
                - generic [ref=e441]:
                  - generic [ref=e442]: ≪
                  - generic [ref=e443]: Sexual side effects vs TURP
              - paragraph [ref=e445]:
                - text: Performed by Mr. Manohar Jesuraj at
                - strong [ref=e446]: Ramsay Tees Valley Hospital, Middlesbrough
          - generic [ref=e448]:
            - generic [ref=e449]:
              - paragraph [ref=e450]: Meet Your Surgeon
              - heading "Understanding Your Care" [level=2] [ref=e451]
              - paragraph [ref=e452]: Watch Mr. Manohar Jesuraj explain our approach to clinical excellence, surgical precision, and patient-centred urology at Best Life Clinic.
            - iframe [ref=e454]:
              - generic [active] [ref=f1e1]:
                - generic "YouTube Video Player" [ref=f1e3]
                - generic [ref=f1e5]:
                  - generic:
                    - generic:
                      - button "Play video" [ref=f1e10] [cursor=pointer]:
                        - generic [ref=f1e13]:
                          - img
                      - button "Hide player controls" [ref=f1e14] [cursor=pointer]
                      - generic [ref=f1e16]:
                        - generic [ref=f1e21]:
                          - generic [ref=f1e22]:
                            - link "Meet Mr Manohar Jesuraj | Urologist on Doctify" [ref=f1e23] [cursor=pointer]:
                              - /url: https://www.youtube.com/watch?v=0QjIM9eYp6k
                            - link "Doctify Experts" [ref=f1e24] [cursor=pointer]:
                              - /url: /channel/UCVjjzrgEEKOZCKDdsRHxksw
                              - generic [ref=f1e25]: Doctify Experts
                          - generic [ref=f1e26]:
                            - button [ref=f1e27] [cursor=pointer]
                            - generic [ref=f1e28]:
                              - generic [ref=f1e29]:
                                - generic: Doctify Experts
                                - generic: 12 subscribers
                              - generic [ref=f1e37]:
                                - generic [ref=f1e38]:
                                  - generic:
                                    - generic:
                                      - img
                                  - button "Subscribe" [ref=f1e41] [cursor=pointer]:
                                    - generic [ref=f1e42]: Subscribe
                                - generic:
                                  - generic:
                                    - img
                        - generic [ref=f1e46]:
                          - generic [ref=f1e47]:
                            - button "Share" [ref=f1e49] [cursor=pointer]:
                              - generic [ref=f1e53]:
                                - img
                            - link "Watch later" [ref=f1e58] [cursor=pointer]:
                              - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26hl%3Den%26next%3D%252Fpost_login&hl=en
                              - generic [ref=f1e62]:
                                - img
                          - link "Watch on YouTube" [ref=f1e69] [cursor=pointer]:
                            - /url: https://www.youtube.com/watch?v=0QjIM9eYp6k
                            - generic [ref=f1e72]:
                              - text: Watch on
                              - img [ref=f1e74]:
                                - generic [ref=f1e76]:
                                  - img
          - generic [ref=e455]:
            - iframe [ref=e456]: Browser doesn&#8217;t support frames:
              - main [ref=f2e2]:
                - generic [ref=f2e3]:
                  - generic [ref=f2e6] [cursor=pointer]:
                    - generic [ref=f2e9]:
                      - generic [ref=f2e10]:
                        - img [ref=f2e11]
                        - img [ref=f2e16]
                      - generic [ref=f2e19]:
                        - img [ref=f2e20]
                        - img [ref=f2e25]
                      - generic [ref=f2e28]:
                        - img [ref=f2e29]
                        - img [ref=f2e34]
                      - generic [ref=f2e37]:
                        - img [ref=f2e38]
                        - img [ref=f2e43]
                      - generic [ref=f2e46]:
                        - img [ref=f2e47]
                        - img [ref=f2e52]
                      - generic [ref=f2e55]: "4.99"
                    - generic [ref=f2e56]:
                      - paragraph [ref=f2e57]:
                        - generic [ref=f2e58]:
                          - text: Based on
                          - generic [ref=f2e59]: "401"
                          - text: reviews
                        - text: ", Verified by"
                      - img [ref=f2e60]
                  - generic [ref=f2e75]:
                    - img [ref=f2e77] [cursor=pointer]
                    - generic [ref=f2e79]:
                      - generic [ref=f2e80]:
                        - generic [ref=f2e83] [cursor=pointer]: Manohar Jesuraj
                        - generic [ref=f2e85]:
                          - paragraph [ref=f2e86]: Overall experience
                          - generic [ref=f2e88]:
                            - generic [ref=f2e89]:
                              - img [ref=f2e90]
                              - img [ref=f2e95]
                            - generic [ref=f2e98]:
                              - img [ref=f2e99]
                              - img [ref=f2e104]
                            - generic [ref=f2e107]:
                              - img [ref=f2e108]
                              - img [ref=f2e113]
                            - generic [ref=f2e116]:
                              - img [ref=f2e117]
                              - img [ref=f2e122]
                            - generic [ref=f2e125]:
                              - img [ref=f2e126]
                              - img [ref=f2e131]
                        - generic [ref=f2e135]:
                          - paragraph [ref=f2e136]: Explanation
                          - generic [ref=f2e138]:
                            - generic [ref=f2e139]:
                              - img [ref=f2e140]
                              - img [ref=f2e145]
                            - generic [ref=f2e148]:
                              - img [ref=f2e149]
                              - img [ref=f2e154]
                            - generic [ref=f2e157]:
                              - img [ref=f2e158]
                              - img [ref=f2e163]
                            - generic [ref=f2e166]:
                              - img [ref=f2e167]
                              - img [ref=f2e172]
                            - generic [ref=f2e175]:
                              - img [ref=f2e176]
                              - img [ref=f2e181]
                        - generic [ref=f2e185]:
                          - paragraph [ref=f2e186]: Bedside manner
                          - generic [ref=f2e188]:
                            - generic [ref=f2e189]:
                              - img [ref=f2e190]
                              - img [ref=f2e195]
                            - generic [ref=f2e198]:
                              - img [ref=f2e199]
                              - img [ref=f2e204]
                            - generic [ref=f2e207]:
                              - img [ref=f2e208]
                              - img [ref=f2e213]
                            - generic [ref=f2e216]:
                              - img [ref=f2e217]
                              - img [ref=f2e222]
                            - generic [ref=f2e225]:
                              - img [ref=f2e226]
                              - img [ref=f2e231]
                      - generic [ref=f2e234]:
                        - generic [ref=f2e236]:
                          - generic [ref=f2e237]:
                            - generic [ref=f2e238]:
                              - img [ref=f2e240]
                              - generic [ref=f2e243]: Verified patient
                            - generic [ref=f2e244]: 26.03.2026
                          - paragraph [ref=f2e246]: “The best there is!!“
                        - generic [ref=f2e247]:
                          - generic [ref=f2e248]: "Patient seen for:"
                          - generic [ref=f2e250]: Vasectomy Reversal
                    - img [ref=f2e252] [cursor=pointer]
            - generic [ref=e461]:
              - heading "Accredited & Regulated Excellence" [level=3] [ref=e462]
              - paragraph [ref=e463]: Tees Urology maintains the highest clinical standards in private urological care — fully regulated, consultant-led, and committed to patient safety at every step. Mr. Manohar Jesuraj practises in accordance with BAUS and NICE guidelines, ensuring that every patient receives evidence-based, compassionate care from their very first appointment.
            - generic [ref=e470]:
              - figure [ref=e473]
              - figure [ref=e476]
              - figure [ref=e479]
              - figure [ref=e482]
    - contentinfo [ref=e483]:
      - generic [ref=e484]:
        - generic [ref=e488]:
          - generic [ref=e489]:
            - figure [ref=e499]
            - paragraph [ref=e503]:
              - text: "Tees Urology & Best Life Microsurgery are trading names of Best Life Healthcare Ltd which is a registered company in England & Wales:"
              - text: Company no. 06711746
          - generic [ref=e512]:
            - link "CQC logo" [ref=e513] [cursor=pointer]:
              - /url: https://www.cqc.org.uk?referer=widget3
              - img "CQC logo" [ref=e514]
            - generic [ref=e515]:
              - generic [ref=e516]: Best Life Clinic
              - generic [ref=e517]:
                - strong [ref=e519]: CQC overall rating
                - text: Good
                - generic [ref=e520]: 20 July 2021
                - link "See the report" [ref=e522] [cursor=pointer]:
                  - /url: https://www.cqc.org.uk/location/1-2711285000?referer=widget3
        - paragraph [ref=e531]: "© 2026 Tees Urology. Reg No: 06711746. Registered in England & Wales"
  - link [ref=e532] [cursor=pointer]:
    - /url: "#wrapper"
    - generic:
      - img
  - button "Scroll to top" [ref=e533] [cursor=pointer]:
    - generic:
      - img
  - status [ref=e534]
  - generic [ref=e537] [cursor=pointer]: Hi! What can I help you with?
  - button "chat-button" [ref=e538] [cursor=pointer]:
    - img [ref=e540]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import AxeBuilder from '@axe-core/playwright';
  3  | 
  4  | test('Accessibility full scan', async ({ page }) => {
  5  |   await page.goto('/');
  6  | 
  7  |   const results = await new AxeBuilder({ page })
  8  |     .withTags(['wcag2a', 'wcag2aa'])
  9  |     .analyze();
  10 | 
> 11 |   expect(results.violations).toEqual([]);
     |                              ^ Error: expect(received).toEqual(expected) // deep equality
  12 | });
```