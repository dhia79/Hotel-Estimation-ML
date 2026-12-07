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
-- Table structure for table `room`
--

DROP TABLE IF EXISTS `room`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `room` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `available` bit(1) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` bigint NOT NULL,
  `type` enum('Suite','Studio') DEFAULT NULL,
  `base_price` bigint DEFAULT NULL,
  `capacity` int NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `room`
--

LOCK TABLES `room` WRITE;
/*!40000 ALTER TABLE `room` DISABLE KEYS */;
INSERT INTO `room` VALUES (8,_binary '','Suite Harmony',165,'Suite',120,0,'greatest room ever','http://localhost:8081/uploads/rooms/1747058696132_room.PNG'),(12,_binary '','Studio Fresh',140,'Studio',95,0,NULL,NULL),(13,_binary '\0','Studio Zen',130,'Studio',85,0,NULL,NULL),(19,_binary '','omkroommmm',99,'Suite',54,54,'azdazd zad azd azd azd','http://localhost:8081/uploads/rooms/1747092187551_room.PNG'),(20,_binary '','boukroom',605,'Suite',560,3,'haja behya','http://localhost:8081/uploads/rooms/1747140428377_1747092187551_room.PNG'),(21,_binary '','zahia room',165,'Suite',120,300,'ahla room','http://localhost:8081/uploads/rooms/1747142379510_room1.PNG'),(22,_binary '','room3',345,'Suite',300,3,'good room with bathroom',NULL),(23,_binary '','test',400,'Suite',NULL,2,'NICE ROOM','http://localhost:8081/uploads/rooms/1747783449745_1746104927618_room-b4.jpg'),(24,_binary '','test',700,'Suite',NULL,62,'nice room','http://localhost:8081/uploads/rooms/1747783548617_1747142379510_room1.PNG');
/*!40000 ALTER TABLE `room` ENABLE KEYS */;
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
