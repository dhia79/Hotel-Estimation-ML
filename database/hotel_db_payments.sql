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
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `amount` int NOT NULL,
  `payment_id` varchar(255) DEFAULT NULL,
  `payment_url` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,5000,NULL,NULL,'PENDING'),(2,5000,NULL,NULL,'PENDING'),(3,5000,NULL,NULL,'PENDING'),(4,250,NULL,NULL,'PENDING'),(5,260,NULL,NULL,'PENDING'),(6,260,NULL,NULL,'PENDING'),(7,260,'OK-oZRllQxi3LKNOqXCk4A','https://flouci.com/pay/OK-oZRllQxi3LKNOqXCk4A','PENDING'),(8,260,'KSKqK2sDQZuae3NLAP9ifg','https://flouci.com/pay/KSKqK2sDQZuae3NLAP9ifg','PENDING'),(9,210,'afqVIaPmQ4uiQFTOB3SFOQ','https://flouci.com/pay/afqVIaPmQ4uiQFTOB3SFOQ','PENDING'),(10,210,'4rP_bseeQi2gN3rwI50w1Q','https://flouci.com/pay/4rP_bseeQi2gN3rwI50w1Q','PENDING'),(11,210,'G1Mu9BFKQZmE522oB-tmFQ','https://flouci.com/pay/G1Mu9BFKQZmE522oB-tmFQ','PENDING'),(12,1155000,'BD32Ho6GSB-gtajra8Ahig','https://flouci.com/pay/BD32Ho6GSB-gtajra8Ahig','PENDING'),(13,1320,'kFbl9bhlTaGQ7E0GmjZ3TA','https://flouci.com/pay/kFbl9bhlTaGQ7E0GmjZ3TA','PENDING'),(14,330,'vsva0kpJQ8-0ZFDMJNOAbQ','https://flouci.com/pay/vsva0kpJQ8-0ZFDMJNOAbQ','PENDING'),(15,495,'XAc2z5WeQJWxJLOz5w9MdA','https://flouci.com/pay/XAc2z5WeQJWxJLOz5w9MdA','PENDING'),(16,1650,'RfH1hRl2TE-p6nZmkS4IfQ','https://flouci.com/pay/RfH1hRl2TE-p6nZmkS4IfQ','PENDING'),(17,1485,'UG-bVxBdS9uYM9g_wZTyHQ','https://flouci.com/pay/UG-bVxBdS9uYM9g_wZTyHQ','PENDING'),(18,5445,'GxQVcxufRfmOCHXZbxY3gw','https://flouci.com/pay/GxQVcxufRfmOCHXZbxY3gw','PENDING'),(19,400,'zUTEfwAyTE2ZB7CGl9Cuew','https://flouci.com/pay/zUTEfwAyTE2ZB7CGl9Cuew','PENDING'),(20,700,'gFqz29GYS82XhdSmYzXxRg','https://flouci.com/pay/gFqz29GYS82XhdSmYzXxRg','PENDING'),(21,8400,'wnhwUAlVTHW1kcCgTLWH2Q','https://flouci.com/pay/wnhwUAlVTHW1kcCgTLWH2Q','PENDING'),(22,400,'PSVOZtFYQf-zyfYAhlXYhA','https://flouci.com/pay/PSVOZtFYQf-zyfYAhlXYhA','PENDING');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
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
