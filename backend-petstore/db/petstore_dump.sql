
CREATE TYPE pet_status_enum AS ENUM ('available', 'pending', 'sold');

CREATE TABLE IF NOT EXISTS public.pets (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    category VARCHAR NOT NULL,
    status pet_status_enum NOT NULL DEFAULT 'available',
    price DECIMAL(10, 2) NOT NULL,
    "photoUrls" TEXT,
    description TEXT,
    age INTEGER,
    breed VARCHAR,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

--
-- Name: users; Type: TABLE; Schema: public;
--

CREATE TABLE IF NOT EXISTS public.users (
    id SERIAL PRIMARY KEY,
    username VARCHAR NOT NULL UNIQUE,
    password VARCHAR NOT NULL,
    role VARCHAR NOT NULL DEFAULT 'user',
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

--
-- Data for Name: pets; Type: TABLE DATA; Schema: public;
--

INSERT INTO public.pets ("name",category,status,price,"photoUrls",description,age,breed,"createdAt","updatedAt") VALUES
	 ('Oliver','Cat','pending'::public.pets_status_enum,220.00,'https://images.unsplash.com/photo-1518791841217-8f162f1e1131','Playful Bengal cat with beautiful spotted coat. Very active and intelligent.',7,'Bengal','2026-02-10 09:16:11.456','2026-02-10 09:16:11.456'),
	 ('Rocky','Dog','available'::public.pets_status_enum,300.00,'https://images.unsplash.com/photo-1560807707-8cc77767d783','Strong and protective German Shepherd. Excellent guard dog.',14,'German Shepherd','2026-02-10 09:17:45.789','2026-02-10 09:17:45.789'),
	 ('Simba','Cat','sold'::public.pets_status_enum,210.00,'https://images.unsplash.com/photo-1543852786-1cf6624b9987','Majestic Maine Coon with thick fur and playful personality.',11,'Maine Coon','2026-02-10 09:18:33.321','2026-02-10 09:20:01.654'),
	 ('Daisy','Dog','available'::public.pets_status_enum,275.00,'https://images.unsplash.com/photo-1507149833265-60c372daea22','Cheerful and friendly Cocker Spaniel. Loves outdoor activities.',8,'Cocker Spaniel','2026-02-10 09:21:10.987','2026-02-10 09:21:10.987'),
	 ('Leo','Cat','available'::public.pets_status_enum,190.00,'https://images.unsplash.com/photo-1573865526739-10659fec78a5','Cute Scottish Fold with folded ears and calm temperament.',5,'Scottish Fold','2026-02-10 09:22:44.654','2026-02-10 09:22:44.654'),
	 ('Coco','Dog','pending'::public.pets_status_enum,260.00,'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8','Small and energetic Chihuahua. Very loyal to owners.',6,'Chihuahua','2026-02-10 09:24:12.852','2026-02-10 09:24:12.852'),
	 ('Nala','Cat','available'::public.pets_status_enum,230.00,'https://images.unsplash.com/photo-1592194996308-7b43878e84a6','Graceful Ragdoll cat. Very affectionate and loves human company.',9,'Ragdoll','2026-02-10 09:25:39.741','2026-02-10 09:25:39.741'),
	 ('Bruno','Dog','sold'::public.pets_status_enum,450.00,'https://images.unsplash.com/photo-1558788353-f76d92427f16','Large and gentle Saint Bernard. Great with children.',20,'Saint Bernard','2026-02-10 09:27:18.963','2026-02-10 09:30:05.112'),
	 ('Bella','Dog','available'::public.pets_status_enum,320.00,'https://images.unsplash.com/photo-1601758228041-f3b2795255f1','Sweet and loving Poodle. Hypoallergenic and great for families.',10,'Poodle','2026-02-10 09:15:21.123','2026-02-18 13:57:43.450735');


-- Reset sequence for pets table
SELECT setval('pets_id_seq', (SELECT MAX(id) FROM public.pets));

--
-- Data for Name: users; Type: TABLE DATA; Schema: public;
--

-- Note: Passwords are bcrypt hashed. Default passwords:
-- admin: admin123
-- user: user123
-- To generate new hashes, run: node db/generate_password_hash.js

INSERT INTO public.users (id, username, password, role, "createdAt") VALUES
(1, 'admin', '$2b$10$rzcbb7suXo0P.si2d348xO8t8pwxpAx5xKGLuDkdjFR0OBpjuEX4a', 'admin', '2026-02-09 07:00:00.000'),
(2, 'user', '$2b$10$orL2UZzFIrT/N0o3.00m2OmPsFltF.I/kqIr/j1DQRQ0IU9l3d7pq', 'user', '2026-02-09 07:00:00.000');

-- Reset sequence for users table
SELECT setval('users_id_seq', (SELECT MAX(id) FROM public.users));

--
-- PostgreSQL database dump complete
--
