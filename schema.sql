BEGIN;
CREATE DATABASE expanders;

CREATE TABLE IF NOT EXISTS clients (
  id GENERATED ALWAYS AS IDENTITY primary key,
  company_name varchar(20),
  contact_email varchar(40)
);

CREATE TABLE IF NOT EXISTS projects (
  id GENERATED ALWAYS AS IDENTITY primary key,
  client_id integer,
  country varchar(20),
  budget integer,
  status varchar(20),
  foreign key(client_id) references clients(id)
);

CREATE TABLE IF NOT EXISTS projects_services_needed (
  project_id integer,
  service varchar(20),
  foreign key(project_id) references projects(id)
);

CREATE TABLE IF NOT EXISTS vendors (
  id GENERATED ALWAYS AS IDENTITY primary key, 
  name varchar(20),
  rating integer,
  response_sla_hours integer
);

CREATE TABLE IF NOT EXISTS vendors_coutries_supported (
  vendor_id integer,
  country varchar(20),
  foreign key(vendor_id) references vendors(id)
);

CREATE TABLE IF NOT EXISTS vendors_services_offered (
  vendor_id integer,
  service varchar(20),
  foreign key(vendor_id) references vendors(id)
);

CREATE TABLE IF NOT EXISTS matches (
  id GENERATED ALWAYS AS IDENTITY primary key, 
  project_id integer,
  vendor_id integer,
  score integer,
  created_at timestamp,
  foreign key(project_id) references projects(id),
  foreign key(vendor_id) references vendors(id)
);
COMMIT;
