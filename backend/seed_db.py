from database import SessionLocal, engine, Base
import models
import utils

Base.metadata.create_all(bind=engine)
db = SessionLocal()


def seed_user(user_name, email, password, first_name, last_name, phone, role):
    existing = db.query(models.User).filter(models.User.userName == user_name).first()
    if not existing:
        db.add(
            models.User(
                userName=user_name,
                email=email,
                password=utils.hash(password),
                firstName=first_name,
                lastName=last_name,
                PhoneNumber=phone,
                role=role,
                profilePicture=None,
            )
        )
        db.commit()
        print(f"Seeded {role} user '{user_name}'.")
    else:
        print(f"User '{user_name}' already exists.")


seed_user("saied", "saied@example.com", "1234", "Saied", "Test", "1234567890", "customer")
seed_user("admin", "admin@carecubs.local", "Admin@123", "Clinic", "Admin", "1000000001", "admin")
seed_user("staff", "staff@carecubs.local", "Staff@123", "Clinic", "Staff", "1000000002", "staff")

seed_doctors = [
    {
        "userName": "doctor",
        "email": "doctor@carecubs.local",
        "password": "1234",
        "firstName": "Amina",
        "lastName": "Hassan",
        "price": 120,
        "bio": "Board-certified pediatrician specializing in newborn care, developmental milestones, and family-centered checkups.",
    },
    {
        "userName": "dr_omar",
        "email": "omar@carecubs.local",
        "password": "Doctor@123",
        "firstName": "Omar",
        "lastName": "Nabil",
        "price": 150,
        "bio": "Experienced pediatric specialist focused on preventive immunizations, asthma management, and childhood nutrition.",
    },
    {
        "userName": "dr_layla",
        "email": "layla@carecubs.local",
        "password": "Doctor@123",
        "firstName": "Layla",
        "lastName": "Mansour",
        "price": 140,
        "bio": "Compassionate pediatrician supporting infants, toddlers, and adolescents with acute and urgent pediatric care.",
    },
]

for doc in seed_doctors:
    existing_doc = db.query(models.Doctor).filter(models.Doctor.userName == doc["userName"]).first()
    if not existing_doc:
        db.add(
            models.Doctor(
                userName=doc["userName"],
                email=doc["email"],
                password=utils.hash(doc["password"]),
                firstName=doc["firstName"],
                lastName=doc["lastName"],
                price=doc["price"],
                role="doctor",
                profilePicture=None,
                bio=doc["bio"],
            )
        )
        db.commit()
        print(f"Seeded doctor '{doc['userName']}'.")
    else:
        print(f"Doctor '{doc['userName']}' already exists.")

db.close()
