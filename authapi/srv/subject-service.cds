using school.db as db;

service SubjectService {

  @restrict: [
    { grant: ['READ', 'CREATE', 'UPDATE', 'DELETE'], to: 'ADMIN' }
  ]
  entity Subjects as projection on db.Subjects;
}   
