Premium Guitar Classes – Full Website + AWS Backend

This project contains a full professional guitar classes website with:

A premium animated homepage

Courses, testimonials, gallery & Instagram feed

Floating enquiry form

WhatsApp chat integration

YouTube embedded videos

AWS-backed serverless enquiry system

Admin enquiry dashboard

The backend is built using AWS Lambda, API Gateway, DynamoDB, SES, and AWS SAM Framework.

🚀 Features
🎨 Modern Frontend

Animated particle background

Full-width Instagram feed

Embedded YouTube performance videos

Stage performance gallery section

Responsive design (mobile-friendly)

Floating enquiry form that follows user scroll

Elegant color scheme with smooth animations

WhatsApp chat button for instant contact

📝 Enquiry Form

Name

Email

Phone

Message

Submits to AWS backend

Shows animated star explosion success popup

Floating form ensures visibility without blocking content

🔥 Backend (AWS Serverless)

Built entirely using AWS free-tier friendly services:

Service	Purpose
API Gateway	Public API endpoints for frontend
Lambda	Handles saving + listing enquiries
DynamoDB	Stores enquiry records
SES	Sends email notifications
CloudWatch Logs	Lambda logging
🧱 Project Structure
/
├── index.html               # Main website UI
├── admin.html               # Admin enquiries dashboard
├── template.yml             # AWS SAM Infrastructure-as-Code
├── samconfig.toml           # SAM deployment config
├── lambda/
│   ├── save.js              # SaveEnquiry Lambda
│   ├── list.js              # ListEnquiries Lambda
│   ├── package.json
│   └── node_modules/        # Backend dependencies
└── .aws-sam/                # SAM build artifacts

⚙️ Backend Architecture Diagram
index.html  →  API Gateway  →  Lambda (save.js)  →  DynamoDB
                                ↓
                                SES → Sends Email Notification
                                
admin.html → API Gateway → Lambda (list.js) → DynamoDB → returns JSON


🧪 Local Development
Build the backend:
sam build

Deploy the backend:
sam deploy --guided


After first deployment:

sam deploy

🔑 AWS Requirements

Before deploying:

Verify your email in AWS SES

Stay in ap-south-1 (Mumbai) for SES sandbox

Set your IAM credentials properly:

aws configure

🌍 Deployment Options
Option 1 — Host static website on GitHub Pages

Upload index.html and assets → GitHub Pages serves them.

Option 2 — Host on AWS S3 + CloudFront (recommended)

You will get:

A fast global CDN

Free SSL (HTTPS)

Custom domain support

I can generate deployment instructions on request.

📸 Screenshots (Optional)

You can add:

Homepage screenshot

Enquiry floating form

Admin dashboard

Instagram feed preview

👨‍🏫 About the Instructor

This website represents Poonam Krishna Tamuli, a professional guitarist who offers:

Beginner to advanced guitar courses

1-on-1 online coaching

Stage performance training

International student sessions

🧩 Future Enhancements

Payment integration (Razorpay / Stripe)

Student login dashboard

Automated class booking calendar

Attendance tracking

Course progress tracking

AI guitar practice assistant

🤝 Contributing

Pull requests are welcome.
For major changes, please open an issue first to discuss.