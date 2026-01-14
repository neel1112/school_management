namespace college.db;

entity Colleges {
  key ID        : Integer;
  name          : String;
  location      : String;

  principal     : Composition of one Principals
                    on principal.college = $self;

  students      : Composition of many Students
                    on students.college = $self;
}

entity Principals {
  key ID        : Integer;
  name          : String;
  age           : Integer;

  college       : Association to Colleges;
}



entity Students {
  key ID        : Integer;
  name          : String;
  course        : String;

  college       : Association to Colleges;
}

entity Books {
  key ID        : Integer;
  title         : String;
  author        : String;
  publishedYear : Integer;
}



//com vs ass

// {
//   "ID": 1,
//   "name": "LDRP Institute of Technology",
//   "location": "Gandhinagar",

//   "principal": {
//     "ID": 101,
//     "name": "Dr. Rajesh Patel",
//     "age": 55
//   },

//   "students": [
//     {
//       "ID": 201,
//       "name": "Neel Merja",
//       "course": "Computer Engineering"
//     },
//     {
//       "ID": 202,
//       "name": "Amit Shah",
//       "course": "Information Technology"
//     }
//   ]
// }


// http://localhost:4004/odata/v4/college/Colleges
