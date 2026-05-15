CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password_digest` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'member',
  `data` text,
  `level` int NOT NULL DEFAULT '0',
  `otp` tinyint(1) DEFAULT '0',
  `state` varchar(255) NOT NULL DEFAULT 'pending',
  `referral_id` bigint DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `index_users_on_uid` (`uid`),
  UNIQUE KEY `index_users_on_email` (`email`),
  UNIQUE KEY `index_users_on_username` (`username`)
)
CREATE TABLE `activities` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `target_uid` varchar(255) DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  `user_ip` varchar(255) NOT NULL,
  `user_ip_country` varchar(255) DEFAULT NULL,
  `user_agent` varchar(255) NOT NULL,
  `topic` varchar(255) NOT NULL,
  `action` varchar(255) NOT NULL,
  `result` varchar(255) NOT NULL,
  `data` text,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `index_activities_on_user_id` (`user_id`),
  KEY `index_activities_on_target_uid` (`target_uid`)
) ENGINE=InnoDB AUTO_INCREMENT=115579 DEFAULT CHARSET=utf8mb3;

