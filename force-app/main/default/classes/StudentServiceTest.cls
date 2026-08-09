@IsTest
private class StudentServiceTest {

    @IsTest
    static void testGetAllStudents() {

        Student__c student = new Student__c(
            Student_Name__c = 'Test Student',
            Department__c = 'Computer Science',
            Year__c = '4th Year',
            Status__c = 'Active'
        );

        insert student;

        Test.startTest();

        List<StudentService.StudentWrapper> students =
            StudentService.getAllStudents();

        Test.stopTest();

        System.assertNotEquals(
            null,
            students,
            'Student list should not be null'
        );

        System.assert(
            students.size() > 0,
            'At least one student should be returned'
        );

        System.assertEquals(
            'Test Student',
            students[0].studentName,
            'Student name should match'
        );
    }


    @IsTest
    static void testSetDefaultStatus() {

        Student__c student = new Student__c(
            Student_Name__c = 'Status Test Student',
            Department__c = 'Computer Science',
            Year__c = '4th Year'
        );

        List<Student__c> students =
            new List<Student__c>{ student };

        Test.startTest();

        StudentService.setDefaultStatus(students);

        Test.stopTest();

        System.assertEquals(
            'Active',
            student.Status__c,
            'Default status should be Active'
        );
    }
}