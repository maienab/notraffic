# **Fullstack Developer Assignment – Maien Abu Gosh**

A **full-stack application** with a **React** frontend and **Node.js (Express)** backend.  
The app manages polygons with basic **CRD** operations, using **PostgreSQL** as the database.

---

## **Features**

**Polygon Management**

- **Create** a new polygon
- **Delete** a polygon by its ID
- **Fetch** all polygons from the database

---

## **Tech Stack**

- **Frontend:** React (Polygon drawing UI, list display, deletion controls)
- **Backend:** Node.js + Express (API handling, input validation, database queries)
- **Database:** PostgreSQL (Dockerized with PostGIS capabilities if needed)
- **ORM:** Handles database queries securely and efficiently

---

## **Running the Application**

**Using Docker:**

```bash
docker compose up --build
```

This will:

- **Build and run** the backend (Express)
- **Build and run** the frontend (React)
- **Start** the PostgreSQL database image

---

## **Testing**

**Frontend:**

```bash
cd front
npm test
```

**Backend:**

```bash
cd back
npm test
```

---

## **Frontend Details**

- **Displays** all existing polygons
- **Allows** the user to draw new polygons using a canvas interface
- **Provides** a list of polygons with delete-by-ID functionality

---

## **Backend Details**

- **Handles** API requests for polygon operations
- **Validates** incoming data
- **Uses** ORM to manage database operations

---

## **Database**

- **PostgreSQL** running in Docker
- **Stores** all polygon data in a dedicated table
