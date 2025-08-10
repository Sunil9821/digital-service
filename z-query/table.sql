use digitalservices;

create table employeeData (
	eid int auto_increment,
    firstname varchar(20),
    lastname varchar(20),
    dob varchar(10),
    doj varchar(10),
    gender varchar(10),
    role varchar(20),
    mobile varchar(10),
    email varchar(30),
    martial varchar(20),
    aadhar varchar(12),
    username varchar(20),
    primary key(eid),
    foreign key(username) references login(username)
);

alter table employeeData auto_increment = 1001;