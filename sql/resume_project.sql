-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: resume_project
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) DEFAULT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (2,'admin','$2y$10$VPtsjvjJ/L/5Kgp66wtS3elpWqpsWMtDkc.0zxmtEuc7lb22E3RxK');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `certifications`
--

DROP TABLE IF EXISTS `certifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `certifications` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) DEFAULT NULL,
  `issuer` varchar(150) DEFAULT NULL,
  `issued_date` date DEFAULT NULL,
  `credential_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `certifications`
--

LOCK TABLES `certifications` WRITE;
/*!40000 ALTER TABLE `certifications` DISABLE KEYS */;
INSERT INTO `certifications` VALUES (1,'Responsive Web Design Developer Certification','freeCodeCamp.org','2025-03-05','https://freecodecamp.org/certification/Johanbuenaventura/responsive-web-design'),(2,'PowerPoint — Certificate of Completion','GCFGlobal','2024-11-26','https://account.gcfglobal.org/verify/lyfOVzy8r3wQ_tGX'),(3,'Excel — Certificate of Completion','GCFGlobal','2024-11-01','https://account.gcfglobal.org/verify/VXWlz43A4TkNLrL2');
/*!40000 ALTER TABLE `certifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `education`
--

DROP TABLE IF EXISTS `education`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `education` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `school` varchar(150) DEFAULT NULL,
  `degree` varchar(150) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `education`
--

LOCK TABLES `education` WRITE;
/*!40000 ALTER TABLE `education` DISABLE KEYS */;
INSERT INTO `education` VALUES (1,'Western Mindanao State University','Associate of Computer Technology Major in Application Development','Completed foundational studies in application development, relational database design, web programming, and object-oriented software construction.','2024-09-05','2026-05-29'),(2,'Western Mindanao State University','Bachelor of Science Major in Computer Science','Coursework in software engineering, operating systems, database architecture, algorithms, and machine learning. Actively developing full-stack academic and institutional web systems.','2024-09-05',NULL);
/*!40000 ALTER TABLE `education` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `experiences`
--

DROP TABLE IF EXISTS `experiences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `experiences` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `company` varchar(100) DEFAULT NULL,
  `role` varchar(100) DEFAULT NULL,
  `tech_stack` varchar(255) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `description` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `experiences`
--

LOCK TABLES `experiences` WRITE;
/*!40000 ALTER TABLE `experiences` DISABLE KEYS */;
INSERT INTO `experiences` VALUES (1,'Online Quiz System','Full Stack Developer','PHP, MySQL, JavaScript, AJAX, CSS, Tailwind CSS','2025-08-24','2025-11-24','Developed a full-stack interactive quiz platform enabling instructors to create assessments and students to take live quizzes in real time.\nImplemented asynchronous AJAX endpoints, relational database migrations, and modular PHP backend classes managed with Composer.\nIntegrated server-side PDF text extraction (smalot/pdfparser) to streamline document-based quiz authoring workflows.'),(3,'Saint Joseph - Calendar Event System','Backend Developer','PHP, MySQL, PDO, Tailwind CSS, CSS','2026-02-16','2026-05-15','Engineered the backend architecture for a school event scheduling and venue management web application using PHP and MySQL PDO.\nImplemented role-based authentication (student, faculty, and admin) with bcrypt password verification and session access control.\nBuilt event plotting, approval workflows, venue scheduling, interactive calendar grid views, and campus announcements modules.');
/*!40000 ALTER TABLE `experiences` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `languages`
--

DROP TABLE IF EXISTS `languages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `languages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `proficiency` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `languages`
--

LOCK TABLES `languages` WRITE;
/*!40000 ALTER TABLE `languages` DISABLE KEYS */;
INSERT INTO `languages` VALUES (3,'English','Professional Working Proficiency'),(4,'Filipino (Tagalog)','Native / Bilingual');
/*!40000 ALTER TABLE `languages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profile`
--

DROP TABLE IF EXISTS `profile`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `profile` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `title` varchar(100) DEFAULT NULL,
  `about` text DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `github` varchar(100) DEFAULT NULL,
  `linkedin` varchar(100) DEFAULT NULL,
  `core_skills` text DEFAULT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `location` varchar(100) DEFAULT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `resume_url` varchar(255) DEFAULT NULL,
  `layout` varchar(50) DEFAULT 'top',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profile`
--

LOCK TABLES `profile` WRITE;
/*!40000 ALTER TABLE `profile` DISABLE KEYS */;
INSERT INTO `profile` VALUES (1,'Johan Buenaventura','Full-Stack & Backend Developer','3rd-year Computer Science student at Western Mindanao State University (WMSU) focused on backend architecture, database design, and full-stack web development. I build clean, reliable systems that solve real-world problems—from multi-tier PHP/MariaDB portals and Node.js/React platforms to Django machine learning web apps and privacy-first local AI tools.','hanjobuenaventura@gmail.com','+63 995 783 2872','https://github.com/JohanBuenaventura','https://www.linkedin.com/in/johan-buenaventura-2a25633a7/','PHP,JavaScript,TypeScript,Python,Java,C++,Node.js,Express.js,React,Django,Flask,Tailwind CSS,HTML5,CSS3,MySQL,MariaDB,REST APIs,JWT Auth,Vite,Git,Linux (WSL),Chrome Extensions,Scikit-learn,Pandas,Figma','2026-12-09 12:53:28','Zamboanga City, Philippines','uploads/profile_1793026323.png','','top');
/*!40000 ALTER TABLE `profile` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `projects` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(150) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `tech_stack` varchar(255) DEFAULT NULL,
  `live_url` varchar(255) DEFAULT NULL,
  `repo_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` VALUES (1,'ShelfSense — Smart Perishable Inventory Prototype','Interactive React and TypeScript inventory management dashboard prototype for tracking cold-storage perishables, batch expiration windows, storage locations, and spoilage risk alerts.','TypeScript, React 19, Vite, Tailwind CSS, Lucide Icons',NULL,'https://github.com/JohanBuenaventura/PrototypeShelfSense'),(2,'Mobile Price Predictor & Market Tier Classifier','End-to-end machine learning web application trained in Jupyter Notebook and deployed with Django and Tailwind CSS. Predicts smartphone retail prices and market tiers from hardware specs (CPU, RAM, storage, battery, 5G, NFC) using serialized scikit-learn models and feature scaling.','Python, Django, Scikit-learn, Pandas, Jupyter Notebook, Tailwind CSS',NULL,'https://github.com/JohanBuenaventura/mobile_price'),(3,'NeoStudy Whisper Local','Privacy-first Chrome and Brave Manifest V3 browser extension paired with a local Python Flask server powered by Faster-Whisper and PyAV. Captures browser tab audio, adjusts video playback speed, and performs 100% offline speech-to-text transcription with copy and download support.','JavaScript, Chrome Extension MV3, Python, Flask, Faster-Whisper, PyAV',NULL,'https://github.com/JohanBuenaventura/NeoStudy-Whisper-Local'),(4,'EDTS — Enterprise Document Tracking System','Full-stack organizational document routing platform supporting multi-department forwarding, receipt confirmation, and complete audit histories. Features JWT authentication, role-based access guards, Multer file attachments, Recharts analytics dashboards, and PDF/CSV report exports.','React, Vite, Tailwind CSS, Node.js, Express.js, MySQL, JWT, Recharts, jsPDF, Multer',NULL,'https://github.com/JohanBuenaventura/dts-system'),(5,'WMSU Student Registration System','Decoupled multi-tier CRUD registration portal for the WMSU Office of the University Registrar built across isolated environments—WSL Ubuntu (Apache2/PHP 8) bridged over TCP/IP to a VirtualBox Kali Linux MariaDB server. Includes multi-role RBAC (Student, Registrar, Admin), CSRF protection, MIME-validated uploads, audit logging, and CSV/print reports.','PHP 8, MariaDB, PDO, Apache2, WSL Ubuntu, VirtualBox, HTML5, CSS3',NULL,'https://github.com/JohanBuenaventura/StudentRegistrationWebsite'),(6,'HugaTiera — Gardening & Landscaping Services Platform','Full-stack local services marketplace and coordination platform for Zamboanga City connecting clients with local gardeners. Features multi-role auth (Client, Gardener, Dual-Role, Assigned Clerks, Admin) with HttpOnly JWT cookies, AI-assisted garden requirement and photo understanding, a unified two-workflow request engine, versioned mutual agreements, booking lifecycle tracking, in-app messaging, and automated integration tests.','React 19, Vite, Node.js, Express 5, MySQL, JWT, Multer, Sharp, Axios',NULL,'https://github.com/JohanBuenaventura/HugaTiera');
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'resume_project'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-09 20:53:46
