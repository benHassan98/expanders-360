BEGIN;
CREATE DATABASE expanders;

USE expanders;

CREATE TABLE IF NOT EXISTS clients (
  id int auto_increment primary key,
  company_name varchar(20),
  contact_email varchar(40)
);

CREATE TABLE IF NOT EXISTS projects (
  id int auto_increment primary key,
  client_id int,
  country varchar(20),
  budget int,
  status varchar(20),
  services_needed json,
  foreign key(client_id) references clients(id)
);

CREATE TABLE IF NOT EXISTS vendors (
  id int auto_increment primary key, 
  name varchar(20),
  rating int,
  response_sla_hours int,
  coutries_supported json,
  services_offered json
);

CREATE TABLE IF NOT EXISTS matches (
  id int auto_increment primary key, 
  project_id int,
  vendor_id int,
  score int,
  created_at timestamp,
  foreign key(project_id) references projects(id),
  foreign key(vendor_id) references vendors(id)
);
COMMIT;
