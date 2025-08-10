create database DigitalServices;
use digitalservices;
create table login (
	username varchar(20),
    password varchar(6),
    role varchar(20)
);
select * from login;

insert into login values('admin', '000000', 'admin');


select * from login where username='admin'and password='000000';
