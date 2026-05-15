create table ip_black_list(
     id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
     ip VARCHAR(255) NOT NULL unique,
     created_at datetime NOT NULL
)

CREATE TABLE ip_banned_user(
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    userId BIGINT UNIQUE NOT NULL,
    uid VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    createdAt datetime NOT NULL,
    isBanned tinyint DEFAULT 0
)

CREATE TABLE last_activities_count(
     id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    count BIGINT UNSIGNED NOT NULL
    createdAt datetime
)
