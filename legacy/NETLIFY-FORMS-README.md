# Impact Edge - Netlify Forms Setup

## How to Deploy with Netlify Forms

### 1. Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login to your account
3. Click "New site from Git" or "Deploy manually"
4. Upload your project files or connect your Git repository

### 2. Enable Form Detection
Netlify automatically detects forms with:
- `data-netlify="true"` attribute
- `netlify` attribute
- `name` attribute on the form

Your contact form is already configured with:
```html
<form name="contact" method="POST" data-netlify="true" action="/thank-you.html">
```

### 3. Configure Form Notifications
1. Go to your site dashboard on Netlify
2. Click "Site settings" → "Forms"
3. Add email notifications for form submissions
4. Set up integrations (Slack, Zapier, etc.)

### 4. Test Your Form
1. Deploy your site
2. Fill out the contact form
3. Submit it
4. Check your Netlify dashboard for submissions
5. Verify email notifications work

## Form Features

- ✅ Spam protection with honeypot field
- ✅ Email validation
- ✅ Success redirect to thank-you page
- ✅ Mobile responsive
- ✅ Accessible design

## Managing Submissions

- View all submissions in Netlify dashboard
- Export data as CSV
- Set up email notifications
- Integrate with CRMs via Zapier

## Security

- Built-in spam filtering
- HTTPS encryption
- No server-side code needed
- Rate limiting included

## Troubleshooting

**Form not working?**
- Check that `data-netlify="true"` is present
- Ensure form has a `name` attribute
- Verify site is deployed on Netlify

**Not receiving emails?**
- Configure notifications in Netlify dashboard
- Check spam folder
- Verify email address is correct

---

For more information, visit: https://docs.netlify.com/forms/setup/</content>
<parameter name="filePath">d:\Agency-Portfolio\NETLIFY-FORMS-README.md