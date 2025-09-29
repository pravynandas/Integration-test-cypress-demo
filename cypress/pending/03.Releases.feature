Feature: Release management

   Validate various operations on the Release page such as creating and managing releases.

   ########## PREPARE ##########
@quicktest
   Scenario: Delete test releas(es) if already exist.
   And user go to the releases page
   # And take a screenshot with name release_management_before_start_of_test
   Then check if release "2020-12-25" already exists and delete if so
   And check if release "2020-12-23" already exists and delete if so
   And check if release "Next-Business-Date" already exists and delete if so

   ########## ERROR Validation without creating a new release ##########
@quicktest
   Scenario: Click on Create New Release button and validate default values
   # And take a screenshot with name release_management_after_data_prep_done
   When in releases page, user click on the "CREATE NEW RELEASE" button
   Then "Create new release" pop-up window shown
   And "Release Name" field should be empty
   And "Release Date" field should have date equal to "Next-Business-Date"
   When user click the "Submit" pop-up button
   Then field "Release Name" should display error message "Field is required"
   And field "Release Date" should not display any error message
   When user type value "Feature Release R1" in field "Release Name"
   Then field "Release Name" should not display any error message
   When user type value " Feature Release R1" in field "Release Name"
   Then field "Release Name" should display error message "Field cannot start or end with spaces"
   When user type value "Feature Release R1" in field "Release Name"
   Then field "Release Name" should not display any error message
   When user type value "Feature Release R1 " in field "Release Name"
   Then field "Release Name" should display error message "Field cannot start or end with spaces"
   When user type value "Feature Release R1" in field "Release Name"
   Then field "Release Name" should not display any error message
   When user type date "Today" in field "Release Date"
   Then field "Release Date" should display error message "Field must be greater than today"
   When user type date "2020-12-25" in field "Release Date"
   And field "Release Date" should not display any error message
   When user click the "Cancel" pop-up button
   Then "Create New Release" pop-up window hidden
   And release "2020-12-25" should not exist

   ########## Creation & Duplicate validation ##########

   Scenario: Create a new release (2020-12-25) & save
   Given in releases page, user click on the "CREATE NEW RELEASE" button
   When user type value "Feature Release R1" in field "Release Name"
   And user type date "2020-12-25" in field "Release Date"
   And user click the "Submit" pop-up button
   Then "Create New Release" pop-up window hidden
   When user select a release "2020-12-25"
   And in home page, verify the page header color is "green"
   And in home page, verify the page title is "Signature Platform - Future State"

   Scenario: Try to create duplicate release (2020-12-25) & validate errors
   Given user go to the releases page
   And in releases page, user click on the "CREATE NEW RELEASE" button
   And user type date "2020-12-25" in field "Release Date"
   When user type value "Feature Release R1" in field "Release Name"
   And user click the "Submit" pop-up button
   Then "Create New Release" pop-up window shown
   And field "Release Name" should display error message "Release title already exists"
   And field "Release Date" should display error message "Release date already exists"
   # And take a screenshot with name release_management_duplicate_release_errors
   And user click the "Cancel" pop-up button

   ########## Update release date & name ##########

   Scenario: Update release date and title BUT don't save
   When user click edit button on release "2020-12-25" card
   Then "Update release" pop-up window shown
   And "Release Name" field should have value equal to "Feature Release R1"
   And "Release Date" field should have date equal to "2020-12-25"
   When user click the "Cancel" pop-up button
   Then "Update release" pop-up window hidden

   Scenario: Update release date and title AND save
   When user click edit button on release "2020-12-25" card
   Then "Update release" pop-up window shown
   When user type value "Feature Release R1 Updated" in field "Release Name"
   And user type date "2020-12-23" in field "Release Date"
   When user click the "Submit" pop-up button
   Then "Update release" pop-up window hidden
   And release "2020-12-25" should not exist
   And release "2020-12-23" should exist

   Scenario: Verify the updated release name and date shown correctly in edit mode
   When user click edit button on release "2020-12-23" card
   Then "Update release" pop-up window shown
   And "Release Name" field should have value equal to "Feature Release R1 Updated"
   And "Release Date" field should have date equal to "2020-12-23"
   # And take a screenshot with name release_management_update_release_confirmation
   When user click the "Cancel" pop-up button
   Then "Update release" pop-up window hidden

   ########## Delete release ##########

   Scenario: Cancel Delete release action
   When user click delete button on release "2020-12-23" card
   Then "Delete release" pop-up window shown
   When user click the "Cancel" pop-up button
   Then "Delete release" pop-up window hidden
   And release "2020-12-23" should exist

   Scenario: Delete release & validate
   When user click delete button on release "2020-12-23" card
   Then "Delete release" pop-up window shown
   When user click the "Submit" pop-up button
   Then "Delete release" pop-up window hidden
   And release "2020-12-23" should not exist
   # And take a screenshot with name release_management_after_end_of_test

   ########## Verify the existence of Promoted Releases ##########
   Scenario: Click on Promoted Releases button and validate default values
   When in releases page, user click on the "PROMOTED RELEASES" button
   Then "Promoted Releases" pop-up window shown
   When user click the "Okay" pop-up button
   Then "Promoted Releases" pop-up window hidden

   ########## Verify the accessibility of View Release change ##########
   Scenario: Click on Eye icon on a release card and verify page elements
   When user click view button on release "2020-12-30" card
   Then the url should include "/release/detail/2020-12-30"
   When click on action button with name "Go Back"
   Then the url should include "/releases"
   When user click approve button on release "2020-12-30" card
   Then verify release "2020-12-30" is shown in approved state
   When user click unapprove button on release "2020-12-30" card
   Then verify release "2020-12-30" is shown in un-approved state