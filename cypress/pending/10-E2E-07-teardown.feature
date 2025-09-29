Feature: Application level End to End test - 07 - Delete Picklist, Approve & Releases (R1, R2, R3)

   Following are the list of tasks performed in the data preparation
   01 - Verify the picklist entry can now be deleted with Delete action button
   02 - Approve releases R1, R2 & R3 and validate the sequence
   03 - Delete release R1 & validate the error message and email notification
   04 - Delete release R2 & validate the error message and email notification
   05 - Delete release R2 & validate the error message and email notification

   Scenario: #01 - Verify the picklist entry can now be deleted with Delete action button
   Given user go to the picklist page   
   And user select "Asset Class" from picklist dropdown
   And user click row item with value "Test Asset Class" under column "English Name" and verify row is selected
   Then verify Delete button is enabled
   And user click on Delete button on the picklist page
   Then verify Delete model "shown"
   And verify the item is not associated with funds
   When click on Yes button on the Delete picklist pop-up
   Then verify Delete model "does not exists"
   And verify an entry "Test Asset Class" is "not listed" under the column "English Name"   

   When user select "Competing Fund" from picklist dropdown
   And user click row item with value "H" under column "Name" and verify row is selected
   Then verify Delete button is enabled
   And user click on Delete button on the picklist page
   Then verify Delete model "shown"
   And verify the item is not associated with funds
   When click on Yes button on the Delete picklist pop-up
   Then verify Delete model "does not exists"
   And verify an entry "H" is "not listed" under the column "Name"

   Scenario: #02 - Approve releases R1, R2 & R3 and validate the sequence
   Given user go to the releases page
   Then verify release "2020-06-30" is shown in un-approved state
   Then verify release "2020-07-31" is shown in un-approved state
   Then verify release "2020-08-31" is shown in un-approved state
   When user click approve button on release "2020-07-31" card
   Then in releases page, verify a warning appears with message "previous release must also be approved."
   Then in releases page, user click on the "Okay" button
   Then verify release "2020-07-31" is shown in un-approved state
   When user click approve button on release "2020-06-30" card
   Then verify release "2020-06-30" is shown in approved state
   Then verify release "2020-07-31" is shown in un-approved state
   Then verify release "2020-08-31" is shown in un-approved state
   When user click approve button on release "2020-07-31" card
   Then verify release "2020-07-31" is shown in approved state
   Then verify release "2020-06-30" is shown in approved state
   Then verify release "2020-08-31" is shown in un-approved state
   When user click approve button on release "2020-07-31" card
   Then verify release "2020-07-31" is shown in un-approved state
   Then verify release "2020-06-30" is shown in approved state
   Then verify release "2020-08-31" is shown in un-approved state
   When user click approve button on release "2020-07-31" card
   Then verify release "2020-07-31" is shown in approved state
   Then verify release "2020-06-30" is shown in approved state
   When user click approve button on release "2020-08-31" card
   Then verify release "2020-08-31" is shown in approved state
   Then verify release "2020-07-31" is shown in approved state
   Then verify release "2020-06-30" is shown in approved state
   When user click approve button on release "2020-06-30" card
   Then verify release "2020-06-30" is shown in un-approved state
   Then verify release "2020-07-31" is shown in un-approved state
   Then verify release "2020-08-31" is shown in un-approved state

   Scenario: #03 - Delete release R1 & validate the error message and email notification
#    Given user go to the releases page
   When user click delete button on release "2020-06-30" card
   Then "Delete release" pop-up window shown
   And wait arbitrarily for about 2000 milli-secnods
   # And take a screenshot with name end-to-end-demo-release-r1-delete-confirmation
   When user click the "Submit" pop-up button
   Then "Delete release" pop-up window hidden
   And release "2020-06-30" should not exist

   #Manually verify an email triggered to the user summarizing above confirmation warnings

   Scenario: #04 - Delete release R2 & validate the error message and email notification
   When user click delete button on release "2020-07-31" card
   Then "Delete release" pop-up window shown
   And wait arbitrarily for about 2000 milli-secnods
   # And take a screenshot with name end-to-end-demo-release-r2-delete-confirmation
   When user click the "Submit" pop-up button
   Then "Delete release" pop-up window hidden
   And release "2020-07-31" should not exist

   Scenario: #05 - Delete release R2 & validate the error message and email notification
   Given user go to the releases page
   When user click delete button on release "2020-08-31" card
   Then "Delete release" pop-up window shown
   And wait arbitrarily for about 2000 milli-secnods
   # And take a screenshot with name end-to-end-demo-release-r2-delete-confirmation
   When user click the "Submit" pop-up button
   Then "Delete release" pop-up window hidden
   And release "2020-08-31" should not exist
