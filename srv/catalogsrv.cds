using {db.students as _Students} from '../db/schema';

service StudentSrv @(path: '/odata/v4/students') {
    
    // @(restrict:[
    //     { grant: 'READ',   to: ['Student.Viewer', 'Student.Editor', 'Student.Admin'] },
    //     { grant: 'CREATE', to: ['Student.Editor', 'Student.Admin'] },
    //     { grant: 'UPDATE', to: ['Student.Editor', 'Student.Admin'] },
    //     { grant: 'DELETE', to: ['Student.Admin'] }
    // ])
    entity StudentsSet as projection on _Students.Students;

    entity ParentsSet as projection on _Students.Parents;

    entity ClassesSet as projection on _Students.Classes;

    entity SubjectsSet as projection on _Students.Subjects;

}