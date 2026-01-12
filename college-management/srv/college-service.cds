using college.db as db;

service CollegeService {

 
  entity Colleges as projection on db.Colleges;

  entity Students as projection on db.Students;
  entity Principals as projection on db.Principals;

  // FUNCTION → READ-ONLY
  function getStudentCount(collegeID: Integer) returns Integer;

  
}



