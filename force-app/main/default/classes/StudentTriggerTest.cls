@isTest
private class StudentTriggerTest {

    @isTest
    static void testStudentTrigger() {

        Student__c student = new Student__c(
            Department__c = 'Computer Science',
            Year__c = '3rd Year'
        );

        Test.startTest();
        insert student;
        Test.stopTest();

        Student__c result = [
            SELECT Status__c
            FROM Student__c
            WHERE Id = :student.Id
        ];

        System.assertEquals('Active', result.Status__c);
    }
}