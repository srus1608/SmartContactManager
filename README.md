## 🟢 Smart Contact Manager

SmartContact Manager is a full-stack application to store, manage, and retrieve contact details of your family, friends, or any contacts.
Built with Spring Boot, Angular, and hosted on AWS EC2 with Docker, it provides a simple and modern way to manage contacts.

## 🚀 Features

✅ Add new contacts with name, phone, date of birth, password, and userId

✅ Fetch contact details based on ID

✅ Modern Bootstrap UI for easy interaction

✅ Backend APIs tested with Postman / Thunder Client

✅ Hosted on AWS EC2 with public access URL

✅ Dockerized for easy deployment

## 🛠 Tech Stack
Layer	Technology
Backend	Spring Boot (Java)
Frontend	Angular + Bootstrap
Database	H2 / MySQL (configurable)
Deployment	Docker + AWS EC2
API Testing	Postman / Thunder Client

## ⚙️ Setup Instructions
1️⃣ Clone Repository
git clone <your-repo-url>
cd SmartContact-Manager

2️⃣ Backend (Spring Boot)

Navigate to backend folder:
cd backend

Build Docker image:
docker build -t smartcontact-backend .

Run container:
docker run -p 8080:8080 smartcontact-backend


Test APIs on Postman / Thunder Client:

Create Profile: POST /api/createProfile
Get Profile by ID: GET /api/profile/{id}

## 3️⃣ Frontend (Angular)

Navigate to frontend folder:
cd frontend

Install dependencies:
npm install

Serve Angular app:
ng serve

Open in browser: http://localhost:4200

## 4️⃣ AWS Deployment

Backend running on EC2 instance with public IP:

http://{aws_url}:8080/api

Frontend configured to call backend AWS URL

Docker ensures easy portability and environment consistency 🌐

## 🖥 Screenshots


## 💡 Usage

Open frontend in browser

Fill Create Profile form

Click Create Profile button

Fetch contact using Profile ID in Fetch Profile section

Success / Error messages displayed for feedback

## 🌟 Notes

1. contactList is automatically empty on creation

2. dob and password are optional

3. User can manage contacts easily without touching the backend

4. Tested thoroughly with Postman / Thunder Client before deployment

## 📌 Future Improvements

Add update / delete contact functionality

Add login / authentication for secure access 🔒

Enhance UI with Angular Material for better UX ✨

Store contacts in persistent cloud database

## 🙏 Acknowledgements

Spring Boot & Angular official docs

Bootstrap framework for responsive design

AWS EC2 for cloud deployment

🎉 Enjoy managing your contacts smartly with SmartContact Manager!
