Feature: Application level End to End test - 01 - Setup

   Following are the list of tasks performed in the data preparation
   01 - Add each new picklist item under "Sub-Adviser/Fund Manager" & "Competing Fund"
   02 - Add a new release "Release E2E R1" (R1) dated 2020-06-30
   03 - Create a new release "Release E2E R2" (R2) dated 2020-07-31

   Scenario: #01 - Add each new picklist item under "Sub-Adviser/Fund Manager" & "Competing Fund"
   Given user go to the picklist page
   When user select "Asset Class" from picklist dropdown
   And user click on Add button on the picklist page
   And type value "Test Asset Class" in field "English Name" on the add picklist pop-up
   And type value "Prueba de Clase de activos" in field "Spanish Name" on the add picklist pop-up
   And click on Save button on the add picklist pop-up
   Then verify Add model "does not exist"
   And verify an entry "Test Asset Class" is "listed" under the column "English Name"
   And verify an entry "Prueba de Clase de activos" is "listed" under the column "Spanish Name"

   When user select "Competing Fund" from picklist dropdown
   And user click on Add button on the picklist page
   And type value "H" in field "Name" on the add picklist pop-up
   And click on Save button on the add picklist pop-up
   Then verify Add model "does not exist"
   And verify an entry "H" is "listed" under the column "Name"

   Scenario: #02 - Add a new release "Release E2E R1" (R1) dated 2020-06-30
   Given user go to the releases page
   And check if release "2020-06-30" already exists and delete if so
   When in releases page, user click on the "CREATE NEW RELEASE" button
   And user type value "Release E2E R1" in field "Release Name"
   And user type date "2020-06-30" in field "Release Date"
   And user click the "Submit" pop-up button
   Then "Create New Release" pop-up window hidden

   Scenario: #03 - Create a new release "Release E2E R2" (R2) dated 2020-07-31
   Given user go to the releases page
   And check if release "2020-07-31" already exists and delete if so
   When in releases page, user click on the "CREATE NEW RELEASE" button
   And user type value "Release E2E R2" in field "Release Name"
   And user type date "2020-07-31" in field "Release Date"
   And user click the "Submit" pop-up button
   Then "Create New Release" pop-up window hidden
