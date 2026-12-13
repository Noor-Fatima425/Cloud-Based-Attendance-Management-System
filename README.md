Cloud-Based Attendance Management System using Face Recognition and AI Chatbot is designed to automate and improve the traditional attendance tracking process used in academic institutions. Manual attendance methods are time-consuming, prone to human error, and allow proxy attendance, making them inefficient for modern educational environments. To overcome these limitations, the proposed system integrates face recognition technology, cloud computing, and AI-based assistance to provide a reliable and intelligent attendance solution.
The system provides separate portals for administrators, lecturers, and students, enabling role-based operations such as course creation, lecturer assignment, student enrollment, attendance recording, and performance analysis. Attendance is captured when a lecturer uploads a classroom photo, which is processed by a Python-based face recognition service to identify students and automatically mark them present or absent.
The system uses Firebase Firestore for secure cloud data storage, Cloudinary for storing images, and Node.js with Express for backend functionality. An AI chatbot is included to help users quickly retrieve attendance details, predictions, and insights.
By combining cloud services with artificial intelligence, the system reduces manual effort, increases accuracy, and provides useful analytics for both students and lecturers. The project demonstrates how modern web technologies and machine learning can be effectively used to build a smart and scalable attendance management system.

AI-based attendance systems are widely used in several domains such as educational institutions, corporate organizations, and training environments. These systems enable automated identification of individuals and efficient record management [4].
Applications include:
• Educational institutions for monitoring student attendance
• Corporate organizations for employee attendance tracking
• Online learning platforms for verifying participation
• Training programs and workshops for maintaining attendance records
• Examination environments for identity verification

1)Initially, the student submits an enrollment request. The administrator verifies the request and adds the student to the course roster. When a lecturer uploads a classroom image, the system forwards the image to the AI processing service.
The service performs image preprocessing, face detection, and feature extraction. Facial encodings are compared with stored encodings to identify students. Based on the results, attendance is automatically marked and stored in the database.
<img width="720" height="788" alt="image" src="https://github.com/user-attachments/assets/5d3e2f51-43b7-4334-9cc2-06e0ef16beed" />

2)The system architecture follows a modular cloud-based design consisting of frontend interface, backend APIs, cloud database, and AI processing components as shown in Fig. 5-3.
The frontend interface allows students, lecturers, and administrators to interact with the system. The backend implemented using Node.js handles API requests and communicates with cloud services.
Firebase Firestore is used for storing structured data such as users, courses, enrollments, and attendance records. Cloudinary is used for storing images securely.
The AI processing layer performs image preprocessing, face detection, feature extraction, and similarity matching.
<img width="704" height="738" alt="image" src="https://github.com/user-attachments/assets/7261a1ab-61e4-4a87-99ae-cd53f0ea77f3" />

3)The Cloud-Based Attendance Management System was implemented using a combination of cloud services, web technologies, and machine learning frameworks. The system integrates Firebase services, Cloudinary cloud storage, a Node.js backend, and a Python-based face recognition microservice to automate the attendance marking process.
The implementation follows a modular architecture where each module performs a specific role within the attendance workflow. The system modules interact with each other through REST APIs and cloud services to ensure scalability, reliability, and efficient processing of attendance data.

4)The system uses Google Firebase Cloud Firestore as the primary database for storing user information, course details, attendance records, and analytics data. Firestore is a cloud-based NoSQL document database that supports real-time synchronization and scalable storage [1].
In Firestore, data is stored in the form of collections and documents, allowing hierarchical representation of academic data such as courses, student enrollments, and attendance sessions. This structure enables efficient retrieval of attendance information and analytics.
The Firestore database structure used in the system is illustrated in Fig. 6-1.
The system includes the following collections:
• Users
Stores profile information of administrators, lecturers, and students along with role identifiers. This enables role-based access control across the system.
• Courses
Contains course details created by administrators with unique course identifiers.
• Enrollment Requests
Stores student requests for course enrollment along with academic details and uploaded face images.
• Lecturer Assignments
Maintains mappings between lecturers and assigned courses based on branch, year, semester, and academic year.
• Student Courses
Represents the official class roster containing students enrolled in each course.
• Attendance Sessions
Stores attendance events created when lecturers upload classroom images.
• Attendance Summary
Stores cumulative attendance statistics for each student including total classes, attended classes, and attendance percentage.
• Class Analytics
Stores aggregated analytics such as class average attendance and lists of high-attendance and low-attendance students.
• Face Encodings
Stores numerical facial embeddings generated from student face images. By using a cloud-based database, the system ensures secure storage, scalability, and real-time synchronization of attendance data [1].
<img width="903" height="579" alt="image" src="https://github.com/user-attachments/assets/dc6c7114-ef9c-4107-9146-b335bcb2e6eb" />

5)The Admin module is responsible for managing academic data and controlling system-level operations. It provides functionalities for managing users, registering courses, approving enrollments, and assigning lecturers to courses.
The major features of the Admin module include:
• Add Student
The administrator can create new student accounts using Firebase Authentication. User information is stored in the Users collection.
• Add Lecturer
Administrators can create lecturer accounts and assign them roles within the system.
• View Users
The system displays the list of registered users stored in the Firestore database.
• Delete Users
Administrators can remove users from both Firebase Authentication and Firestore database.
• Register Course
Administrators can create courses using unique course identifiers.
• View Courses
Allows administrators to verify course information stored in the database.
• Enrollment Approval
Students submit enrollment requests that are stored in the Enrollment Requests collection. The administrator reviews and approves these requests.
• Assign Lecturer to Course
Administrators assign lecturers to specific courses using course details such as branch, semester, and academic year.

6)The Lecturer module enables lecturers to conduct attendance sessions and monitor class performance.
Before marking attendance, the system verifies whether the lecturer is authorized to handle the selected course using the lecturer_assignments collection.
To mark attendance, the lecturer uploads a classroom photograph through the system dashboard. The image is uploaded to cloud storage and the backend creates a new attendance session in the attendance_sessions collection.
The system then sends the image URL to the face recognition microservice. The AI service detects faces in the classroom image and compares them with stored facial encodings.
Students whose faces match stored encodings are marked present, while others are marked absent automatically.
The Lecturer module dashboard is illustrated in Fig. 6-2-2.
Lecturers can also view attendance analytics such as:
• total number of students in the class
• total sessions conducted
• class average attendance percentage
• list of students with low attendance
These analytics help lecturers identify irregular attendance patterns and improve academic monitoring.

7)the Student module allows students to enroll in courses, upload face images, and monitor their attendance performance.
Students first complete their academic profile including branch, semester, academic year, and CGPA. This information is stored in the users collection.
To enroll in a course, students submit an enrollment request along with multiple face images. These images are used to generate facial encodings required for automated recognition.
Once the administrator approves the request, the student is added to the student_courses collection, which represents the official class roster.
Students can view their attendance statistics through the analytics dashboard. The dashboard displays course-wise attendance percentage and overall attendance performance.

8)The attendance management system uses a cloud-based face recognition pipeline to automatically identify students from classroom images.
The overall pipeline architecture is illustrated in the image below.
<img width="590" height="784" alt="image" src="https://github.com/user-attachments/assets/64b36763-9e17-4aae-8e24-e26af7b5b3da" />

The pipeline consists of multiple processing stages including:
• data collection
• image preprocessing
• face detection
• feature extraction
• similarity matching
• attendance generation
Each stage ensures reliable recognition and accurate attendance results.

9)The system uses Cloudinary cloud storage to store student images and classroom images. Storing images in a dedicated cloud storage platform improves scalability and reduces database load.
Instead of storing images directly in Firestore, the system stores image URLs generated by Cloudinary. When a classroom image is uploaded, the backend retrieves the image from Cloudinary using its secure URL.
The Python face recognition service downloads the image using the requests library and converts it into a NumPy array suitable for image processing.
Before performing face recognition, the system evaluates image quality to ensure reliable detection.
The preprocessing stage checks:
• brightness level
• image sharpness
Brightness is calculated using mean pixel intensity, while sharpness is calculated using the variance of Laplacian method.
Images that are too dark or blurry are rejected to avoid incorrect recognition results.
Face detection identifies the locations of faces present in the classroom image. The system uses the face_recognition library, which is built on top of the Dlib deep learning framework. The library uses a CNN-based face detection model capable of detecting multiple faces within a single image.
->After detecting faces, the system extracts facial features and converts them into numerical vectors called face encodings. Each face is represented as a 128-dimensional vector, which captures unique facial characteristics such as eye distance, nose shape, and jawline structure [4]. These encodings are stored in the face_encodings collection for future comparison.
->Before performing recognition, the system loads stored facial encodings of students belonging to the class. These encodings are retrieved from the Firestore database and stored in memory for similarity comparison.
->Face matching is performed using similarity comparison between encoding vectors.
The similarity is calculated using Euclidean Distance:
d = √ Σ (xi − yi)²
->Interpretation:
smaller distance → higher similarity
larger distance → lower similarity
->Decision threshold used:
distance < 0.43 → face matched
distance ≥ 0.43 → no match
Confidence score is calculated as:
confidence = (1 − distance) × 100
->If the distance between two encodings is below a predefined threshold value, the faces are considered a match. This method ensures reliable recognition with minimal false positives.
->After matching faces, the system determines whether each student is present or absent.
Students whose faces match stored encodings are marked present, while the remaining students are marked absent automatically.
Attendance records are stored in the attendance_sessions collection.
->After marking attendance, the system updates cumulative attendance statistics for each student.
The attendance_summary collection stores:
• total classes conducted
• classes attended
• attendance percentage
Attendance percentage is calculated using:
Attendance % = (Attended Classes / Total Classes) × 100
5.3.11 Updating Class Analytics
Class-level analytics are generated using aggregated attendance data.
The system computes:
• class average attendance percentage
• list of students with low attendance
• list of students with high attendance
These analytics are stored in the class_analytics collection and displayed in lecturer dashboards.

->The system integrates an AI-powered chatbot to provide an interactive and intelligent interface for retrieving attendance information. The chatbot is implemented using Google Dialogflow, which provides Natural Language Processing (NLP) capabilities to understand user queries expressed in natural language. The chatbot interface is embedded into the web application using Dialogflow Messenger, allowing both students and lecturers to interact with the system conversationally.
The chatbot communicates with the backend using a webhook API endpoint /chatbot. When a user enters a query, Dialogflow processes the text input and classifies it into a predefined intent. The identified intent along with extracted parameters is sent to the backend, where the system retrieves relevant data from Firebase Firestore collections and generates a structured response.
The backend extracts the user identifier from the session information and determines the role of the user using the users collection. Based on the user role, the chatbot provides access only to relevant functionalities. Students can retrieve personal attendance information, while lecturers can access class-level analytics. 
->Then intent training is done for teacher, student, admin roles.
->Dialogflow provides an ML Classification Threshold setting that controls how confidently the system must match a user query to a particular intent. In this system, the threshold value is set to 0.7 It ensures that the chatbot selects an intent only when the confidence score of classification is sufficiently high. This reduces incorrect intent detection and ensures more reliable responses.
If the confidence score of a query is below 0.7, Dialogflow does not trigger any predefined intent and instead activates the Default Fallback Intent.
Using a higher threshold improves accuracy because similar but unrelated queries are not incorrectly matched, incorrect responses are reduced, fallback AI response can handle ambiguous queries. Thus, the threshold helps maintain a balance between flexibility and correctness of responses.
->Dialogflow extracts dynamic values from user queries using entities and parameters. This allows a single intent to handle multiple variations of queries without creating separate intents for each value.
Example:
User query:
What is my attendance in Artificial Intelligence
Extracted parameter:
course = Artificial Intelligence
The backend uses this parameter to retrieve attendance details from Firestore collections.
Similarly, in attendance prediction:
User query:
If I miss 3 classes what will happen
Extracted parameter:
number = 3
The backend uses this value to calculate predicted attendance percentage. Parameter extraction makes the chatbot flexible and scalable because it avoids creating multiple intents for each course or numeric value.
->The chatbot determines whether the user is a student or lecturer by retrieving role information from the users collection.
Role-based validation ensures:
•	students cannot access lecturer analytics
•	lecturers cannot access student-specific attendance data
Each intent verifies user role before generating a response. This improves security and ensures appropriate access control within the chatbot.
->The chatbot uses a hybrid architecture combining Dialogflow intent classification with Groq AI fallback responses. If a user query does not match any predefined intent with sufficient confidence (below threshold 0.7), Dialogflow triggers the Default Fallback Intent.In this case, the backend sends the user query to the Groq language model, which generates a conversational response. Hence. it ensures: accurate responses for attendance queries using database values and flexible conversational capability for general questions
Using only AI models may produce incorrect numerical results. Therefore, attendance statistics are always retrieved from Firestore to maintain correctness of academic data.

->The chatbot workflow consists of the following steps:
1.	User enters query in chatbot interface
2.	Dialogflow processes query using NLP model
3.	Intent classification confidence is compared with threshold value (0.7)
4.	If confidence is high, matched intent is triggered
5.	Parameters such as course name or number are extracted
6.	Backend verifies user role from users collection
7.	Backend retrieves required attendance data from Firestore collections.
8.	Response is formatted and returned to chatbot interface
9.	If no intent matches threshold, Groq AI generates fallback response
This workflow ensures that the chatbot provides accurate academic information while maintaining flexibility for general conversation.




