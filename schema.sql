BEGIN;
CREATE DATABASE expanders;

USE expanders;

CREATE TABLE IF NOT EXISTS clients (
  id int auto_increment primary key,
  company_name varchar(20),
  contact_email varchar(40) UNIQUE NON NULL,
  password varchar(100),
  role varchar(30)
);

CREATE TABLE IF NOT EXISTS projects (
  id int auto_increment primary key,
  client_id int,
  country varchar(20),
  budget int,
  status ENUM('ACTIVE', 'IN_ACTIVE'),
  foreign key(client_id) references clients(id)
);

CREATE TABLE IF NOT EXISTS projects_services_needed (
  project_id int,
  service varchar(30),
  foreign key(project_id) references projects(id)
);

CREATE TABLE IF NOT EXISTS vendors (
  id int auto_increment primary key, 
  name varchar(20),
  rating int,
  response_sla_hours int,
  sla_expired boolean
);

CREATE TABLE IF NOT EXISTS vendors_countries_supported (
  vendor_id int,
  country varchar(20),
  foreign key(vendor_id) references vendors(id)
);

CREATE TABLE IF NOT EXISTS vendors_services_offered (
  vendor_id int,
  service varchar(20),
  foreign key(vendor_id) references vendors(id)
);


CREATE TABLE IF NOT EXISTS matches (
  id int auto_increment primary key, 
  project_id int,
  vendor_id int,
  score int,
  created_at timestamp,
  UNIQUE (project_id, vendor_id),
  foreign key(project_id) references projects(id),
  foreign key(vendor_id) references vendors(id)
);
COMMIT;
