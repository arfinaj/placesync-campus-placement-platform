## Engineering an end-to-end recruitment system through full-stack architecture and integrated machine learning services.

**[🌐 Live Demo](https://placesync-connect.vercel.app/) | [💻 Source Code](https://github.com/arfinaj/placesync-campus-placement-platform)**

PlaceSync connects students, recruiters, and Training and Placement Officers (TPOs) through a centralized platform for managing campus recruitment.

### Why This Project?

**Who is it for?**

Students, recruiters, and placement officers involved in campus hiring.

**What problem does it solve?**

Addresses fragmented placement processes, disconnected information, and the challenges of coordinating recruitment across multiple stakeholders.

**Why does it matter?**

Creates a more organized hiring process, improves candidate visibility, and supports informed placement decisions.

### Key Features

- **Role-Based Portals:** Dedicated workspaces for students, recruiters, and TPOs.
- **AI Resume Analysis:** Evaluates resume relevance against job descriptions using Gemini.
- **Job & Application Management:** Handles job postings, applications, and candidate tracking.
- **Interview Coordination:** Supports interview scheduling and recruitment updates.
- **Placement Analytics:** Provides insights into application progress and placement activities.

<img width="1812" height="995" alt="image" src="https://github.com/user-attachments/assets/0e89b112-db53-4e78-89a4-696977749edf" />




<img width="1641" height="987" alt="image" src="https://github.com/user-attachments/assets/e17f5dfc-54f8-47f4-b78a-7832b48a6457" />



<img width="1883" height="991" alt="image" src="https://github.com/user-attachments/assets/152706da-8bf7-4739-bc90-d11b6d041384" />

<img width="1866" height="985" alt="image" src="https://github.com/user-attachments/assets/af3bfc4b-8aab-4fe6-90e3-0a04105f3b64" />






### Clone the repository:

```bash
git clone https://github.com/arfinaj/placesync-campus-placement-platform.git
```

### Navigate into the project:

```bash
cd placesync-campus-placement-platform
```

### Install dependencies:

```bash
npm install
```

### Run the development server:

```bash
npm run dev
```

### Build for production:

```bash
npm run build
```

---

### Tech Stack

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **AI Resume Analysis:** Python, Google Gemini API
- **ML Concepts:** TF-IDF, Logistic Regression, scikit-learn
- **ML API:** FastAPI

### Resume Analysis Service

The resume analysis service runs separately from the main application.

Navigate to the `resume-ai` directory, activate the Python virtual environment, install the required dependencies, and start the FastAPI server:

```bash
cd resume-ai
pip install -r requirements.txt
```

```bash
.\venv\Scripts\activate
```

```bash
uvicorn main:app --reload --port 8000
```

Configure the required environment variables in the respective `.env` files before running the application.

---

*Beyond the usual coursework, PlaceSync was developed as my engineering major project, bringing together full-stack development and AI-driven resume analysis.*
