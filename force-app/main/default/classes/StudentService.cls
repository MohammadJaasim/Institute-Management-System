public with sharing class StudentService {

    public class StudentWrapper {
        @AuraEnabled public Id id;
        @AuraEnabled public String studentName;
        @AuraEnabled public String department;
        @AuraEnabled public String year;
        @AuraEnabled public String status;

        public StudentWrapper(student__c student) {
            id = student.Id;
            studentName = student.student_Name__c;
            department = String.valueOf(student.Department__c);
            year = String.valueOf(student.Year__c);
            status = String.valueOf(student.Status__c);
        }
    }

    @AuraEnabled(cacheable=true)
    public static List<StudentWrapper> getAllStudents() {

        List<StudentWrapper> results = new List<StudentWrapper>();

        for (student__c student : [
            SELECT Id, student_Name__c, Department__c, Year__c, Status__c
            FROM student__c
            ORDER BY student_Name__c
        ]) {
            results.add(new StudentWrapper(student));
        }

        return results;
    }

    public static void setDefaultStatus(List<student__c> students) {

        for (student__c stu : students) {

            if (String.isBlank(stu.Status__c)) {
                stu.Status__c = 'Active';
            }

        }
    }
}