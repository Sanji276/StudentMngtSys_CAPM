namespace db.students;

using {
    cuid,
    managed
} from '@sap/cds/common';

entity Students : cuid, managed {

    RollNumber      : String(20);
    Name            : String(100);
    Age             : Integer;
    Email           : String(100);
    PhoneNumber     : String(20);
    EnrollmentDate  : Date;

    Status : String(10) enum {
        Active   = 'Active';
        Inactive = 'Inactive';
    };

    // Many Students -> One Class
    Class : Association to Classes;

    // One Student -> Many Parents
    Parents : Composition of many Parents
        on Parents.Student = $self;
}


entity Parents : cuid, managed {

    Name         : String(100);
    PhoneNumber  : String(20);
    Email        : String(100);

    Relationship : String(20) enum {
        Father = 'Father';
        Mother = 'Mother';
        Brother = 'Brother';
        Sister = 'Sister';
        Guardian = 'Guardian';
    };

    // Many Parents -> One Student
    Student : Association to Students;
}


entity Classes : cuid, managed {

    Name        : String(50);
    Teacher     : String(100);
    Schedule    : String(100);

    // One Class -> Many Students
    Students : Association to many Students
        on Students.Class = $self;

    // Navigation to junction table
    ClassSubjects : Composition of many Classes_Subjects
        on ClassSubjects.Class = $self;
}


entity Subjects : cuid, managed {

    Name    : String(50);
    Code    : String(20);
    Teacher : String(100);

    // Navigation to junction table
    SubjectClasses : Composition of many Classes_Subjects
        on SubjectClasses.Subject = $self;
}

entity Classes_Subjects : cuid, managed {
    // Foreign key to Classes
    Class   : Association to Classes;
    // Foreign key to Subjects
    Subject : Association to Subjects;
}