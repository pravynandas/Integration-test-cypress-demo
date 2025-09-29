Feature: Application level End to End test - 05 - Release R1 & R2

   Following are the list of tasks performed in the data preparation
   01 - Edit few attributes (including newly added picklists) in fund CFI for the release R1 & validate fund edits in this release
   02 - Verify in Master table that attribute edited earlier in R2 now reverted to the value in R1.
   03 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.
   04 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.

   Scenario: #01 - Edit few attributes (including newly added picklists) in fund CFI for the release R1 & validate fund edits in this release
   Given user select a release "2020-06-30"
   When in master table, search for the term "CFI" in top-right search bar
   And user click on fund "CFI" hyperlink to view
   When click on action button with name "Edit"
   And click Confirm on the edit fund confirmaiton dialog
   # And in edit fund page, verify the button "Archive" is not available
   And click on action button with name "Expand"
   # And user type "Test Fund 369000" in field "Underlying Investment"
   # And user type "Test Asset Class" in field "English Asset Class"
   # And user type "Y" in field "Merrill Lynch Covered"
   # And user type "F&J&H" in field "Competing Fund"
   And user type "2020-06-28" in field "NY Sub Account Date"
   And click on action button with name "Save Changes"
   #TODO: Verify an error appears while saving the record
   And click "I Understand" on the fund save confirmaiton dialog
   When in master table, search for the term "CFI" in top-right search bar
   # And verify value "Test Fund 369000" under column "Underlying Investment" for fund "CFI" is highlighted in green
   # And verify value "Test Asset Class" under column "English Asset Class" for fund "CFI" is highlighted in green
   # And verify value "Y" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   # And verify value "F&J&H" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-06-28" under column "NY Sub Account Date" for fund "CFI" is highlighted in green

   Scenario: #02 - Verify in Master table that attribute edited earlier in R2 now reverted to the value in R1.
   Given user select a release "2020-07-31"
   When in master table, search for the term "CFI" in top-right search bar
   # And verify value "Test Fund 369" under column "Underlying Investment" for fund "CFI" is highlighted in green
   # And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   # And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-06-28" under column "NY Sub Account Date" for fund "CFI" is highlighted in green

   Scenario: #03 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.
   Given user go to the releases page
   When user click view button on release "2020-06-30" card
   And in release view, verify only 1 no.of rows are populated
   And in release view, user click row item with following values and verify reject dialog appears
   | Investment ID USA  |  CFI                  |
   | Attribute          |  Investment ID USA    |
   | Old Value          |  *** origin ***       |
   | New Value          |  CFI                  |
   | Type               |  New                  |
   When click on action button with name "Cancel"
   And click on action button with name "Go Back"

   Scenario: #04 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.
   # Given user go to the releases page
   When user click view button on release "2020-07-31" card
   And in release view, verify only 2 no.of rows are populated
   And click on action button with name "Go Back"
