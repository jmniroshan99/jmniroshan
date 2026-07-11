# JM Niroshan — Digital Health Profile

A Netlify-ready static website for a Digital Health / Health Information Systems career direction.

## Professional Focus

- Electronic Health Record (EHR) and Hospital Information Management System (HIMS/HHIMS)
- Patient registration, OPD flow, pharmacy, lab, radiology, ward and report workflows
- Health data quality, registers, validation checks and reporting
- ICD-10 clinical coding awareness and medical terminology learning
- HL7 FHIR interoperability concepts, API governance, privacy, audit logs and role-based access
- Excel, Power BI, SQL, Firebase, React, PHP and secure web application development

## Files

```text
index.html
thank-you.html
_redirects
netlify.toml
assets/
  css/style.css
  js/main.js
  images/
  documents/JM_Niroshan_CV.pdf
```

## How to edit

1. Open `index.html`.
2. Change name, email, phone, LinkedIn, GitHub and project details.
3. Replace `assets/images/profile.webp` with your own profile photo if needed.
4. Replace `assets/documents/JM_Niroshan_CV.pdf` with your latest CV.
5. Deploy again after saving changes.

## Netlify deployment — drag and drop

1. Go to Netlify and sign in.
2. Create a new site or open Netlify Drop.
3. Drag the whole project folder into the deploy area.
4. Netlify will publish this static website because `netlify.toml` uses `publish = "."` and no build command.

## Netlify deployment — GitHub recommended

1. Create a GitHub repository.
2. Upload all files from this folder.
3. In Netlify, create a new site from Git.
4. Select the repository.
5. Build command: leave empty.
6. Publish directory: `.`
7. Deploy.

## Contact form

The contact form is configured with Netlify Forms:

```html
<form name="contact" method="POST" data-netlify="true">
```

After deployment, enable/check Forms in the Netlify dashboard. Submissions will appear in the Netlify site admin panel.

## Notes

- This website is fully static: no PHP backend is required.
- `contact.php` is not needed on Netlify.
- The ICD-10 coding helper project is described as a learning/demo project, not an official clinical coding product.


## Profile image
The website uses `assets/images/profile-front.png` as the main profile photo.
