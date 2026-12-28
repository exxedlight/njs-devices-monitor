-- DB CREATION
CREATE TABLE DeviceTypes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE Rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE Devices (
  id CHAR(36) PRIMARY KEY, -- UUID here
  typeid INT NOT NULL,
  name VARCHAR(100) NOT NULL DEFAULT '',
  online BOOLEAN NOT NULL DEFAULT false,
  last_heartbeat DATETIME DEFAULT NULL,
  FOREIGN KEY (typeid) REFERENCES DeviceTypes(id) ON DELETE RESTRICT
);

CREATE TABLE DevicesInRooms (
  id CHAR(36) PRIMARY KEY,
  deviceId CHAR(36) NOT NULL,
  roomId INT NULL,
  timestamp DATETIME,
  FOREIGN KEY (deviceId) REFERENCES Devices(id) ON DELETE CASCADE,
  FOREIGN KEY (roomId) REFERENCES Rooms(id) ON DELETE CASCADE
);

CREATE TABLE Activities (
  id CHAR(36) PRIMARY KEY,
  deviceId CHAR(36) NOT NULL,
  source_ip VARCHAR(45) NOT NULL,
  start DATETIME NOT NULL,
  end DATETIME DEFAULT NULL,
  FOREIGN KEY (deviceId) REFERENCES Devices(id) ON DELETE CASCADE
);

CREATE TABLE Events (
  id CHAR(36) PRIMARY KEY,
  deviceId CHAR(36) NOT NULL,
  level INT NOT NULL CHECK (level in (0,1,2)),
  msg TEXT NOT NULL,
  timestamp DATETIME NOT NULL,
  FOREIGN KEY (deviceId) REFERENCES Devices(id) ON DELETE CASCADE
);

CREATE TABLE Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role INT NOT NULL CHECK (role in (0,1))
);
-- ***********************************************************************


insert into DeviceTypes (id, name) values
(1, "PC"),
(2, "Mobile"),
(3, "Router"),
(4, "Lamp"),
(5, "Light sensor"),
(6, "Motion sensor"),
(7, "Smoke sensor"),
(8, "Water sensor");





-- DROPS
drop table Users;
drop table DevicesInRooms;
drop table Rooms;
drop table Activities;
drop table Events;
drop table Devices;
drop table DeviceTypes;
-- **********************************














