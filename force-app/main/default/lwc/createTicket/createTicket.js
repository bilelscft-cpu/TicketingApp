import { LightningElement, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import TICKET_OBJECT from '@salesforce/schema/Ticket__c';
import TITLE_FIELD from '@salesforce/schema/Ticket__c.Name';
import DESC_FIELD from '@salesforce/schema/Ticket__c.Description__c';
import PRIORITY_FIELD from '@salesforce/schema/Ticket__c.Priorite__c';

export default class CreateTicket extends LightningElement {
    @track title;
    @track description;
    @track priority;

    get priorityOptions() {
        return [
            { label: 'Basse', value: 'Basse' },
            { label: 'Moyenne', value: 'Moyenne' },
            { label: 'Haute', value: 'Haute' }
        ];
    }

    handleTitleChange(event) { this.title = event.target.value; }
    handleDescChange(event) { this.description = event.target.value; }
    handlePriorityChange(event) { this.priority = event.target.value; }

    handleCreate() {
        const fields = {};
        fields[TITLE_FIELD.fieldApiName] = this.title;
        fields[DESC_FIELD.fieldApiName] = this.description;
        fields[PRIORITY_FIELD.fieldApiName] = this.priority;

        const recordInput = { apiName: TICKET_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Succès',
                        message: 'Le ticket a été créé avec succès !',
                        variant: 'success'
                    })
                );
                // Réinitialiser le formulaire
                this.title = '';
                this.description = '';
                this.priority = '';
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Erreur lors de la création',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}