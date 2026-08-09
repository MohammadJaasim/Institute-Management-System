import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { deleteRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
import getAllStudents from '@salesforce/apex/StudentService.getAllStudents';

const ACTIONS = [
    { label: 'Edit', name: 'edit' },
    { label: 'Delete', name: 'delete' }
];

const COLUMNS = [
    {
        label: 'Student Name',
        fieldName: 'studentUrl',
        type: 'url',
        sortable: true,
        typeAttributes: {
            label: {
                fieldName: 'studentName'
            },
            target: '_self'
        }
    },
    {
        label: 'Department',
        fieldName: 'department',
        type: 'text',
        sortable: true
    },
    {
        label: 'Year',
        fieldName: 'year',
        type: 'text',
        sortable: true
    },
    {
        label: 'Status',
        fieldName: 'status',
        type: 'text',
        sortable: true
    },
    {
        type: 'action',
        typeAttributes: {
            rowActions: ACTIONS
        }
    }
];

export default class StudentList extends NavigationMixin(LightningElement) {

    columns = COLUMNS;

    students = [];
    allStudents = [];
    filteredStudents = [];

    wiredResult;

    isModalOpen = false;
    isDeleteModalOpen = false;
    isLoading = true;

    selectedStudentId;
    selectedStudentName;

    sortedBy;
    sortedDirection = 'asc';

    pageSize = 5;
    currentPage = 1;
    totalPages = 1;

    searchKey = '';
    selectedDepartment = 'All';
    selectedStatus = 'All';

    departmentOptions = [
        { label: 'All Departments', value: 'All' }
    ];

    statusOptions = [
        { label: 'All Status', value: 'All' },
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' }
    ];

    @wire(getAllStudents)
    wiredStudents(result) {

        this.wiredResult = result;

        if (result.data) {

            this.allStudents = result.data.map(student => ({
                ...student,
                studentUrl: `/lightning/r/student__c/${student.id}/view`
            }));

            this.createDepartmentOptions();
            this.applyFilters();

            this.isLoading = false;

        } else if (result.error) {

            console.error('Student Load Error =>', result.error);

            this.isLoading = false;

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: 'Unable to load students.',
                    variant: 'error'
                })
            );
        }
    }

    createDepartmentOptions() {

        const departments = [
            ...new Set(
                this.allStudents
                    .map(student => student.department)
                    .filter(department => department)
            )
        ];

        this.departmentOptions = [
            { label: 'All Departments', value: 'All' },
            ...departments.map(department => ({
                label: department,
                value: department
            }))
        ];
    }

    handleSearch(event) {

        this.searchKey = event.target.value.toLowerCase();

        this.currentPage = 1;
        this.applyFilters();
    }

    handleDepartmentChange(event) {

        this.selectedDepartment = event.detail.value;

        this.currentPage = 1;
        this.applyFilters();
    }

    handleStatusChange(event) {

        this.selectedStatus = event.detail.value;

        this.currentPage = 1;
        this.applyFilters();
    }

    applyFilters() {

        this.filteredStudents = this.allStudents.filter(student => {

            const matchesSearch =
                !this.searchKey ||
                (student.studentName &&
                    student.studentName
                        .toLowerCase()
                        .includes(this.searchKey)) ||
                (student.department &&
                    student.department
                        .toLowerCase()
                        .includes(this.searchKey)) ||
                (student.status &&
                    student.status
                        .toLowerCase()
                        .includes(this.searchKey));

            const matchesDepartment =
                this.selectedDepartment === 'All' ||
                student.department === this.selectedDepartment;

            const matchesStatus =
                this.selectedStatus === 'All' ||
                student.status === this.selectedStatus;

            return (
                matchesSearch &&
                matchesDepartment &&
                matchesStatus
            );
        });

        this.updatePagination();
    }

    handleSort(event) {

        const fieldName = event.detail.fieldName;
        const sortDirection = event.detail.sortDirection;

        this.sortedBy = fieldName;
        this.sortedDirection = sortDirection;

        const data = [...this.filteredStudents];

        data.sort((a, b) => {

            let valueA = a[fieldName] || '';
            let valueB = b[fieldName] || '';

            valueA = valueA.toString().toLowerCase();
            valueB = valueB.toString().toLowerCase();

            let comparison = 0;

            if (valueA > valueB) {
                comparison = 1;
            } else if (valueA < valueB) {
                comparison = -1;
            }

            return sortDirection === 'asc'
                ? comparison
                : comparison * -1;
        });

        this.filteredStudents = data;

        this.currentPage = 1;
        this.updatePagination();
    }

    updatePagination() {

        this.totalPages = Math.ceil(
            this.filteredStudents.length / this.pageSize
        );

        if (this.totalPages === 0) {
            this.totalPages = 1;
        }

        if (this.currentPage > this.totalPages) {
            this.currentPage = this.totalPages;
        }

        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;

        this.students = this.filteredStudents.slice(start, end);
    }

    handlePrevious() {

        if (this.currentPage > 1) {
            this.currentPage--;
            this.updatePagination();
        }
    }

    handleNext() {

        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updatePagination();
        }
    }

    get isFirstPage() {
        return this.currentPage === 1;
    }

    get isLastPage() {
        return this.currentPage === this.totalPages;
    }

    get totalStudents() {
        return this.allStudents.length;
    }

    get activeStudents() {

        return this.allStudents.filter(
            student =>
                student.status &&
                student.status.toLowerCase() === 'active'
        ).length;
    }

    get inactiveStudents() {

        return this.allStudents.filter(
            student =>
                student.status &&
                student.status.toLowerCase() === 'inactive'
        ).length;
    }

    handleOpenModal() {
        this.isModalOpen = true;
    }

    handleCloseModal() {
        this.isModalOpen = false;
    }

    handleSuccess() {

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Student Created Successfully',
                variant: 'success'
            })
        );

        this.isModalOpen = false;
        this.isLoading = true;

        refreshApex(this.wiredResult)
            .finally(() => {
                this.isLoading = false;
            });
    }

    handleError(event) {

        console.error('Create Student Error =>', event.detail);

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error',
                message: event.detail.message,
                variant: 'error'
            })
        );
    }

    handleRowAction(event) {

        const action = event.detail.action.name;
        const row = event.detail.row;

        if (action === 'edit') {

            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.id,
                    objectApiName: 'student__c',
                    actionName: 'edit'
                }
            });

        } else if (action === 'delete') {

            this.selectedStudentId = row.id;
            this.selectedStudentName = row.studentName;

            this.isDeleteModalOpen = true;
        }
    }

    handleCancelDelete() {

        this.isDeleteModalOpen = false;
        this.selectedStudentId = null;
        this.selectedStudentName = null;
    }

    handleConfirmDelete() {

        this.isLoading = true;

        deleteRecord(this.selectedStudentId)

            .then(() => {

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Student deleted successfully.',
                        variant: 'success'
                    })
                );

                this.isDeleteModalOpen = false;

                this.selectedStudentId = null;
                this.selectedStudentName = null;

                return refreshApex(this.wiredResult);
            })

            .catch(error => {

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: error.body.message,
                        variant: 'error'
                    })
                );

            })

            .finally(() => {
                this.isLoading = false;
            });
    }
}