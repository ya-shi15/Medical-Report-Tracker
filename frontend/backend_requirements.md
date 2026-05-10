# MediTrack AI - Backend Requirements & Data Model

This document outlines all the data points, forms, and attributes used in the MediTrack AI frontend. It is written in plain language to help backend developers design the database schema, APIs, and Entity-Relationship (ER) Diagrams.

---

## 1. User Account & Authentication
These are the fields required when a user creates an account, logs in, or views their profile.

**Registration / Profile Fields:**
- `First Name` (String, Required)
- `Last Name` (String, Required)
- `Email Address` (String, Required, Unique)
- `Password` (String, Min 8 characters, Hashed in DB)
- `Date of Birth` (Date, Optional)
- `Gender` (Enum/String: Male, Female, Other, Optional)
- `Phone Number` (String, Optional)
- `Join Date` (Timestamp, Auto-generated on signup)

**User Settings & Preferences (Booleans):**
- `Email Notifications` (Send alerts when report analysis is complete)
- `Follow-up Reminders` (Remind user to take follow-up tests)
- `Weekly Health Summary` (Send weekly health trend emails)
- `Two-Factor Authentication` (Enable extra security layer)

---

## 2. Medical Report Upload
When a user uploads a new medical document via the Upload Modal, the frontend will send a request containing the file and this metadata.

**Upload Attributes:**
- `Report File` (File Blob: PDF, JPG, PNG - Max 20MB)
- `Original File Name` (String)
- `Patient Name` (String, Required)
- `Patient Age` (Integer, Required)
- `Doctor Name` (String, Optional)
- `Lab / Hospital Name` (String, Optional)
- `Report Type` (String/Enum: *Complete Blood Count (CBC), Lipid Profile, Thyroid Function Test, HbA1c / Diabetes, Kidney Function Test, Liver Function Test, Vitamin Panel, Other*)
- `Report Date` (Date)
- `Additional Notes` (Text, Optional - *e.g., symptoms or current medications*)

---

## 3. Parsed Report Data & AI Output
After the AI processes the uploaded report, the backend must save the extracted data and return it to the frontend to display the results table and insights.

**Report Summary Data:**
- `Total Abnormal Values` (Integer)
- `Total Borderline Values` (Integer)
- `Total Normal Values` (Integer)

**Test Parameters (List of results in the table):**
For every test parameter found in the report (e.g., Haemoglobin, WBC Count), the backend needs to store:
- `Parameter Name` (String, *e.g., "Haemoglobin"*)
- `Short Name / Code` (String, *e.g., "HGB"*)
- `Patient Value` (String, *e.g., "9.2 g/dL"*)
- `Normal Range` (String, *e.g., "13.5–17.5 g/dL"*)
- `Status` (String/Enum: *Normal, Borderline, High Risk*)
- `Visual Percentage` (Integer 0-100: *Used by frontend to draw the progress bar*)

**AI Health Insights (List of warning/info boxes):**
- `Insight Level` (String/Enum: *Danger, Warning, Success, Info*)
- `Insight Title` (String, *e.g., "⚠️ Possible Iron Deficiency Anaemia"*)
- `Insight Description` (Text, Detailed explanation)

---

## 4. Chatbot History
Data required to maintain the conversation history between the user and the MediBot AI for a specific medical report.

**Chat Messages:**
- `Report ID` (Foreign Key linking to the specific report)
- `Sender Type` (String/Enum: *user, bot*)
- `Message Text` (Text)
- `Timestamp` (DateTime)

---

## 5. ER Diagram Setup (Table Suggestions)
For the database architect, here is the suggested relational structure (Tables/Collections) based on the frontend UI:

1. **`Users` Table**
   - Stores user identity, profile details, and auth credentials.
2. **`User_Preferences` Table**
   - 1-to-1 relationship with `Users`. Stores boolean toggles.
3. **`Medical_Reports` Table**
   - 1-to-Many relationship with `Users` (A user has many reports). Stores file URLs, doctor info, and summary counts.
4. **`Test_Results` Table**
   - 1-to-Many relationship with `Medical_Reports` (A report has many test results). Stores individual parameters like Haemoglobin, RBC, etc.
5. **`Report_Insights` Table**
   - 1-to-Many relationship with `Medical_Reports`. Stores the AI-generated health tips and warnings.
6. **`Chat_Messages` Table**
   - 1-to-Many relationship with `Medical_Reports`. Stores the chatbot conversation history specific to that report.
