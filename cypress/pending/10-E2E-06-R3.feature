Feature: Application level End to End test - 06 - Release R3

   Following are the list of tasks performed in the data preparation
   01 - Create a new release "Release E2E R3" (R3) dated 2020-08-31
   02 - In Release page for the Release R3, verify the no changes are scheduled yet
   03 - Edit few attributes (including newly added picklists) in fund CFI for the release R2 & validate fund edits in this release
   04 - Verify the new fund CFI added in R1 and updated in R2 appears in R3 master table as well
   05 - Verify the new fund CFI added in R1 appears in R2 master table as well

   Scenario: #01 - Create a new release "Release E2E R3" (R3) dated 2020-08-31
   Given user go to the releases page
   And check if release "2020-08-31" already exists and delete if so
   When in releases page, user click on the "CREATE NEW RELEASE" button
   And user type value "Release E2E R3" in field "Release Name"
   And user type date "2020-08-31" in field "Release Date"
   And user click the "Submit" pop-up button
   Then "Create New Release" pop-up window hidden

   Scenario: #02 - In Release page for the Release R3, verify the no changes are scheduled yet
   Given user go to the releases page
   When user click view button on release "2020-08-31" card
   And in release view, verify no scheduled rows are populated
   When click on action button with name "Go Back"

   # Scenario: #03 - Edit few attributes (including newly added picklists) in fund CFI for the release R2 & validate fund edits in this release
   # Given user select a release "2020-08-31"
   # When in master table, search for the term "CFI" in top-right search bar
   # And user click on fund "CFI" hyperlink to view
   # When click on action button with name "Edit"
   # And click Confirm on the edit fund confirmaiton dialog
   # And in edit fund page, verify the button "Archive" is not available

   Scenario: #04 - Verify the new fund CFI added in R1 and updated in R2 appears in R3 master table as well
   Given user select a release "2020-08-31"
   Then in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369" under column "Underlying Investment" for fund "CFI" is highlighted in green
   And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-06-28" under column "NY Sub Account Date" for fund "CFI" is highlighted in green
   # Verify all the sort order entires are highlithed in yellow (coming from R2)
   Then in master table, search for the term "LXD" in top-right search bar
   And verify value "*" under column "Chad's Risk" for fund "LXD" is highlighted in yellow
   And verify value "*" under column "Withdrawal Sort Order" for fund "LXD" is highlighted in yellow
   And verify value "*" under column "Asset Class Risk Order" for fund "LXD" is highlighted in yellow
   
   # Scenario: #05 - Verify the new fund CFI added in R1 appears in R2 master table as well
   # Given user select a release "2020-08-31"
   #TODO: select a fund that is having changes in R1 and edit some changes in R3 and then archive in R3.
   # And user click on fund "ABG" hyperlink to view
   # When click on action button with name "Edit"
   # And click Confirm on the edit fund confirmaiton dialog
   #TODO: 1. Edit some properties of this fund & save
   #2. Go to release-view page and validate the schedule changes
   #3. Go ahead and archive it
   #4. Verify the changes are gone and only one row is present in release-view
   #5. #TODO (later) once the release promoted verify the fund is archived with production/previous-release changes
   # And in edit fund page, verify the button "Archive" is not available