Feature: Application level End to End test - 04 - Picklist Association

   Following are the list of tasks performed in the data preparation
   01 - Verify picklist item(s) cannot be deleted after being associated with a fund
   02 - Remove the association of the picklist entries to the fund in R2 & verify in Master table
   03 - Verify the updated attribute values in Master table for R1 & R2
   04 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.
   05 - In Release page for the Release R2, verify no idividual udpates are posted.

   Scenario: #01 - Verify picklist item(s) cannot be deleted after being associated with a fund
   Given user go to the picklist page   
   And user select "Asset Class" from picklist dropdown
   And user click row item with value "Test Asset Class" under column "English Name" and verify row is selected
   Then verify Delete button is enabled
   And user click on Delete button on the picklist page
   Then verify Delete model "shown"
   And verify the item is associated with funds "CFI"
   And wait arbitrarily for about 1000 milli-secnods
   # And take a screenshot with name end-to-end-demo-picklist-fund-association-warning-Astcls
   And click on Cancel button on the Delete picklist pop-up

   And user select "Competing Fund" from picklist dropdown
   And user click row item with value "H" under column "Name" and verify row is selected
   Then verify Delete button is enabled
   And user click on Delete button on the picklist page
   Then verify Delete model "shown"
   And verify the item is associated with funds "CFI"
   And wait arbitrarily for about 1000 milli-secnods
   # And take a screenshot with name end-to-end-demo-picklist-fund-association-warning-CompFnd
   And click on Cancel button on the Delete picklist pop-up

   Scenario: #02 - Remove the association of the picklist entries to the fund in R2 & verify in Master table
   Given user go to the releases page
#    When user click view button on release "2020-07-31" card
#    And in release view, user click row item with following values and verify reject dialog appears
#    | Investment ID USA  |  CFI                      |
#    | Attribute          |  Underlying Investment    |
#    | Old Value          |  Test Fund 369            |
#    | New Value          |  Test Fund 369000         |
#    | Type               |  Update                   |
#    And in release view, user click on "Proceed" button
   When user click view button on release "2020-07-31" card
   And in release view, user click row item with following values and verify reject dialog appears
   | Investment ID USA  |  CFI                      |
   | Attribute          |  English Asset Class      |
   | Old Value          |  Balanced                 |
   | New Value          |  Test Asset Class         |
   | Type               |  Update                   |
   And in release view, user click on "Proceed" button
#    When user click view button on release "2020-07-31" card
#    And in release view, user click row item with following values and verify reject dialog appears
#    | Investment ID USA  |  CFI                      |
#    | Attribute          |  Merrill Lynch Covered    |
#    | Old Value          |  N                        |
#    | New Value          |  Y                        |
#    | Type               |  Update                   |
#    And in release view, user click on "Proceed" button
   When user click view button on release "2020-07-31" card
   And in release view, user click row item with following values and verify reject dialog appears
   | Investment ID USA  |  CFI                      |
   | Attribute          |  Competing Fund           |
   | Old Value          |  F&J                      |
   | New Value          |  F&J&H                    |
   | Type               |  Update                   |
   And in release view, user click on "Proceed" button
#    When user click view button on release "2020-07-31" card
#    And in release view, user click row item with following values and verify reject dialog appears
#    | Investment ID USA  |  CFI                      |
#    | Attribute          |  NY Sub Account Date      |
#    | Old Value          |  2020-06-30               |
#    | New Value          |  2020-07-31               |
#    | Type               |  Update                   |
#    And in release view, user click on "Proceed" button
#    When user click view button on release "2020-07-31" card
#    And in release view, user click on "Restore columns" button
#    When in release view, user click on "Go BacK" button

   #TODO: Reject competing fund's value in R2 and verify in master table the value is reverted to it's R1 value.

   #TODO: Update NY Sub Account Date to old value something else in R1

   Scenario: #03 - Verify the updated attribute values in Master table for R1 & R2
   Given user select a release "2020-07-31"
   When in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369000" under column "Underlying Investment" for fund "CFI" is highlighted in green
   And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   And verify value "Y" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-07-31" under column "NY Sub Account Date" for fund "CFI" is highlighted in green
   
   When user select a release "2020-06-30"
   And in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369" under column "Underlying Investment" for fund "CFI" is highlighted in green
   And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-06-30" under column "NY Sub Account Date" for fund "CFI" is highlighted in green

   Scenario: #04 - In Release page for the Release R1, verify only one row for the new fund is scheduled & no idividual udpates.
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

   Scenario: #05 - In Release page for the Release R2, verify no idividual udpates are posted.
   # Given user go to the releases page
   When user click view button on release "2020-07-31" card
   And in release view, verify only 3 no.of rows are populated
   And click on action button with name "Go Back"
