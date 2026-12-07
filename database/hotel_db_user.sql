-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: hotel_db
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `user_role` enum('ADMIN','CUSTOMER') DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `reset_token` varchar(255) DEFAULT NULL,
  `token_expiration` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `user_chk_1` CHECK ((`user_role` in (_utf8mb4'ADMIN',_utf8mb4'CUSTOMER')))
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (4,'21@example.com','password123','CUSTOMER','Test User',NULL,NULL,NULL,NULL),(5,'19@example.com','$2a$10$Z3EpE2FSQmtowmZzrmVePOc7RoMtp4zsB7MjKDEf/ysFgFwfEe7Wm','CUSTOMER','DHIA MOKCHAHA',NULL,NULL,NULL,NULL),(6,'dhiamok79@example.com','$2a$10$gPlsqRZjeBtMoGVoO1gSBOP36xVR/heFclAOtdVWfgu9kouoF.eMy','CUSTOMER','dhia mok',NULL,NULL,NULL,NULL),(7,'dhiamok123456@example.com','$2a$10$YICFYvFdyUDB3F8zXHBX2OQBFAsO9nbkZIMAFO3ejzRMiB4j1dwWm','CUSTOMER','dhiapatron',NULL,NULL,NULL,NULL),(8,'dhiadmin2@example.com','$2a$10$F.L4h6lhDwBhewsyHsMMb.75kIgXIhjSs8Nzq190agz64JTYiEEoq','CUSTOMER','siladmin',NULL,NULL,NULL,NULL),(9,'admin2@example.com','$2a$10$lx9PuT7XUmAL7gRCnB4UBe15Sem79pbC9elqC5p4m5bM/T0IHmLFm','CUSTOMER','admino',NULL,NULL,NULL,NULL),(10,'adminou@example.com','$2a$10$21GxueM9Ec13eyAFTPTOa.np12KaNMFhvLuc17Yr6IXcX6cd4qJ9C','CUSTOMER','adminou',NULL,NULL,NULL,NULL),(11,'adminouu@example.com','$2a$10$BPLAsX7Qv32hmT7uEMabhe8rlQJiDfgiTILIig6Acnx3wOp4jeS1q','ADMIN','adminouu',NULL,NULL,NULL,NULL),(12,'louay@gmail.com','$2a$10$auBUXeofhl47VXuJDOJEDOLOGgdeSGusiqkqSCK07nQjMkkD08XEm','CUSTOMER','LouayAwedi',NULL,NULL,NULL,NULL),(13,'dhiamok45@gmail.com','$2a$10$Qi70cwd5buKqahfq7Zwlv.QaW7Q/Umtg96RhQxKyUUq6MeV/u/Sdy','CUSTOMER','Dhia',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-25 23:06:06
