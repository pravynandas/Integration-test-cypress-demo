Feature: Application level End to End test - 03 - Release R2

   Following are the list of tasks performed in the data preparation
   01 - Move sort order categories and family codes around and preview/save results
   02 - In Release page for the Release R2, verify the no changes are scheduled yet
   03 - Verify the new fund CFI added in R1 appears in R2 master table as well
   04 - Verify the sort order changes made in R2 are not appear in R1
   05 - Validate the preview for default withdrawal's sort order
   06 - Validate the preview for default Asset Class's sort order
   07 - Move sort order categories and family codes around and preview/save results
   08 - Move sort order categories and family codes around and preview/save results
   09 - Edit few attributes (including newly added picklists) in fund CFI for the release R2 & validate fund edits in this release
   10 - Verify in Master table that new attribute values applied to release R2.
   11 - Verify in Master table that new attribute values not applied to release R1.

   Scenario: #01 - Move sort order categories and family codes around and preview/save results
   Given user select a release "2020-07-31"
   And user go to the sort page
   And in sort order page, user select "Chad's Order" from the drop down
   And in sort order page, user drag-and-drop category item at position 3 to position 1
   And in sort order page, user drag-and-drop category item at position 2 to position 8
   And in sort order page, user drag-and-drop category item at position 10 to position 5
   And in sort order page, user drag-and-drop category item at position 1 to position 10
   When in sort order page, click "Save" action button.
   And in sort order page, click "Yes" on the save confirmation dialog.

   Scenario: #02 - In Release page for the Release R2, verify the no changes are scheduled yet
   Given user go to the releases page
   When user click view button on release "2020-07-31" card
   And in release view, verify no scheduled rows are populated
   When click on action button with name "Go Back"

   Scenario: #03 - Verify the new fund CFI added in R1 appears in R2 master table as well
   Given user select a release "2020-07-31"
#    #Then in master table, scroll to bring the row with fund id "CFI" in to visible scope
   Then in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369" under column "Rebranded Retail Sub-Account Name" for fund "CFI" is highlighted in green
#    And verify value "S&P 500" under column "Secondary Index" for fund "CFI" is highlighted in green
#    And verify value "TXYS" under column "SECIDs" for fund "CFI" is highlighted in green
   And verify value "TestFnd369" under column "10 Character Code (USA/NY)" for fund "CFI" is highlighted in green
#    And verify value "N" under column "QDIA" for fund "CFI" is highlighted in green
#    And verify value "N" under column "Passive Options" for fund "CFI" is highlighted in green
#    And verify value "Natural Resources" under column "ICWeb Category" for fund "CFI" is highlighted in green
   And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   # Verify all the sort order entires are highlithed in yellow
   # Then in master table, search for the term "LXD" in top-right search bar
   And verify value "489" under column "Chad's Risk" for fund "CFI" is highlighted in green
   And verify value "131" under column "Withdrawal Sort Order" for fund "CFI" is highlighted in green
   And verify value "65" under column "Asset Class Risk Order" for fund "CFI" is highlighted in green

#TODO: Due to a bug this test is on hold.
   # Scenario: #04 - Verify the sort order changes made in R2 are not appear in R1
   # Given user select a release "2020-06-30"
   Then in master table, search for the term "LXD" in top-right search bar
   And verify value "62" under column "Chad's Risk" for fund "LXD" is highlighted in yellow
   And verify value "374" under column "Withdrawal Sort Order" for fund "LXD" is highlighted in yellow
   And verify value "284" under column "Asset Class Risk Order" for fund "LXD" is highlighted in yellow

#TODO: Go back to Picklist page and verify the above set order still retained; currently it's not.


   Scenario: #04 - Validate the preview for default chad's sort order
   Given the controller is "sortorder"
   When user visit the endpoint "previewsave/order" with custom parameter headers
   And parameters being
   | releaseDate     | 2020-12-30                           |
   | flag            | preview                              |
   | riskType        | chads_risk                           |
   | categoryOrder   | 1,2,3,4,5,6,7,8,9,10                 |
   | tdFamilyOrder   | 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15  |
   | trFamilyOrder   | 1,2,3,4                              |
   Then the response should be not null and have a response node
   And the response should be at least 500

   Scenario: #05 - Validate the preview for default withdrawal's sort order
   Given the controller is "sortorder"
   When user visit the endpoint "previewsave/order" with custom parameter headers
   And parameters being
   | releaseDate     | 2020-12-30                           |
   | flag            | preview                              |
   | riskType        | withdrawal_order                     |
   | categoryOrder   | 1,2,3,4,5,6,7,8,9,10                 |
   | tdFamilyOrder   | 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15  |
   | trFamilyOrder   | 1,2,3,4                              |
   Then the response should be not null and have a response node
   And the response should be at least 500

   Scenario: #06 - Validate the preview for default Asset Class's sort order
   Given the controller is "sortorder"
   When user visit the endpoint "previewsave/order" with custom parameter headers
   And parameters being
   | releaseDate     | 2020-12-30                                                                        |
   | flag            | preview                                                                           |
   | riskType        | asset_class_order                                                                 |
   | categoryOrder   | 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30  |
   Then the response should be not null and have a response node
   And the response should be at least 500

   Scenario: #07 - Move sort order categories and family codes around and preview/save results
   Given user select a release "2020-07-31"
   And user go to the sort page
   And in sort order page, user select "Chad's Order" from the drop down
   And in sort order page, verify the category "Guaranteed Accounts" is listed at position 1
   And in sort order page, verify the category "Growth & Income" is listed at position 2
   And in sort order page, verify the category "Target Date" is listed at position 3
   And in sort order page, verify the category "G.I.F.L V3" is listed at position 4
   And in sort order page, verify the category "Aggressive Growth" is listed at position 5
   And in sort order page, verify the category "Conservative" is listed at position 6
   And in sort order page, verify the category "Income" is listed at position 7
   And in sort order page, verify the category "Target Risk" is listed at position 8
   And in sort order page, verify the category "Growth" is listed at position 9
   And in sort order page, verify the category "G.I.F.L V1&2" is listed at position 10

   Scenario: #08 - Move sort order categories and family codes around and preview/save results
   Given user select a release "2020-06-30"
   And user go to the sort page
   And in sort order page, user select "Chad's Order" from the drop down
   And in sort order page, verify the category "Target Date" is listed at position 1
   And in sort order page, verify the category "Target Risk" is listed at position 2
   And in sort order page, verify the category "G.I.F.L V1&2" is listed at position 3
   And in sort order page, verify the category "G.I.F.L V3" is listed at position 4
   And in sort order page, verify the category "Guaranteed Accounts" is listed at position 5
   And in sort order page, verify the category "Conservative" is listed at position 6
   And in sort order page, verify the category "Income" is listed at position 7
   And in sort order page, verify the category "Growth & Income" is listed at position 8
   And in sort order page, verify the category "Growth" is listed at position 9
   And in sort order page, verify the category "Aggressive Growth" is listed at position 10

   Scenario: #09 - Edit few attributes (including newly added picklists) in fund CFI for the release R2 & validate fund edits in this release
   Given user select a release "2020-07-31"
   When in master table, search for the term "CFI" in top-right search bar
   And user click on fund "CFI" hyperlink to view
   When click on action button with name "Edit"
   And click Confirm on the edit fund confirmaiton dialog
   And in edit fund page, verify the button "Archive" is not available
   And click on action button with name "Expand"
   And user type "Test Fund 369000" in field "Underlying Investment"
   And user type "Test Asset Class" in field "English Asset Class"
   And user type "Y" in field "Merrill Lynch Covered"
   And user type "F&J&H" in field "Competing Fund"
   And user type "2020-07-31" in field "NY Sub Account Date"
   And click on action button with name "Save Changes"
   #TODO: If same changes made again, validate "No changes made for this fund"
   And click "Yes" on the fund save confirmaiton dialog

   Scenario: #10 - Verify in Master table that new attribute values applied to release R2.
   Given user select a release "2020-07-31"
   When in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369000" under column "Underlying Investment" for fund "CFI" is highlighted in green
   And verify value "Test Asset Class" under column "English Asset Class" for fund "CFI" is highlighted in green
   And verify value "Y" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "F&J&H" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-07-31" under column "NY Sub Account Date" for fund "CFI" is highlighted in green

   Scenario: #11 - Verify in Master table that new attribute values not applied to release R1.
   Given user select a release "2020-06-30"
   When in master table, search for the term "CFI" in top-right search bar
   And verify value "Test Fund 369" under column "Underlying Investment" for fund "CFI" is highlighted in green
   And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green
   And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   And verify value "2020-06-30" under column "NY Sub Account Date" for fund "CFI" is highlighted in green
