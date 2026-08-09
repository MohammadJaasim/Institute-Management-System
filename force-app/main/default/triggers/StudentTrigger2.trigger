trigger StudentTrigger2 on Student__c (before insert) {
    StudentTriggerHandler.beforeInsert(Trigger.new);
}