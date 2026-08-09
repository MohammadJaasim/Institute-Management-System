public with sharing class StudentTriggerHandler {

    public static void beforeInsert(List<Student__c> students) {

        StudentService.setDefaultStatus(students);

    }

}