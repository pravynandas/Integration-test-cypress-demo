Feature: Defect Management

   Scenario: User can create a default defect just with title
   Given I am on the defects page
   When I click the "New Defect" button
   Then a dialog with title "Create New Defect" should be visible
   When I fill in the defect name with "Default Defect"
   # And I fill in the defect description with "This is a test defect description."
   # And I select the defect status "Open"
   # And I select the defect priority "High"
   # And I select the defect severity "High"
   # And I fill in the defect assignee with "John Doe"
   And I click the "Create Defect" button
   Then I should see the toast message "Defect created."
   And I should see "Default Defect" in the defects list
   And the index 1 defect should have "ID" "1"
   And the index 1 defect should have "Name" "Default Defect"
   And the index 1 defect should have "Status" "Open"
   And the index 1 defect should have "Priority" "Low"
   And the index 1 defect should have "Severity" "Low"
   And the index 1 defect should have "Assignee" "--self--"
   And the index 1 defect should have "Found At" "less than a minute"
   And click on the defect in index 1 and verify the title in the dialog "Default Defect"
   And verify the defect detail dialog field "Description" is "No description provided."
   And verify the defect detail dialog field "Status" is "Open"
   And verify the defect detail dialog field "Priority" is "Low"
   And verify the defect detail dialog field "Severity" is "Low"
   And verify the defect detail dialog field "Assignee" is "--self--"
   And verify the defect detail dialog field "Application" is "default"
   And verify the defect detail dialog field "Attachments" is "No attachments."
   When I click the "Close" button


   Scenario: User can create a defect with custom fields
   Given I am on the defects page
   When I click the "New Defect" button
   Then a dialog with title "Create New Defect" should be visible
   When I fill in the defect name with "Custom Defect"
   And I fill in the defect description with "This is a test defect description."
   And I select the defect status "In Test"
   And I select the defect priority "Medium"
   And I select the defect severity "High"
   And I fill in the defect assignee with "John Doe"
   And I click the "Create Defect" button
   Then I should see the toast message "Defect created."
   And I should see "Custom Defect" in the defects list
   And the index 2 defect should have "ID" "2"
   And the index 2 defect should have "Name" "Custom Defect"
   And the index 2 defect should have "Status" "In Test"
   And the index 2 defect should have "Priority" "Medium"
   And the index 2 defect should have "Severity" "High"
   And the index 2 defect should have "Assignee" "John Doe"
   And the index 2 defect should have "Found At" "less than a minute"
   And click on the defect in index 2 and verify the title in the dialog "Custom Defect"
   And verify the defect detail dialog field "Description" is "This is a test defect description."
   And verify the defect detail dialog field "Status" is "In Test"
   And verify the defect detail dialog field "Priority" is "Medium"
   And verify the defect detail dialog field "Severity" is "High"
   And verify the defect detail dialog field "Assignee" is "John Doe"
   And verify the defect detail dialog field "Application" is "default"
   And verify the defect detail dialog field "Attachments" is "No attachments."
   When I click the "Close" button


   Scenario: User can create a defect with custom fields and custom project
   Given I am on the defects page
   When I click the "New Defect" button
   Then a dialog with title "Create New Defect" should be visible
   When I fill in the defect name with "Custom Defect"
   And I fill in the defect description with "This is a test defect description."
   And I select the defect status "In Test"
   And I select the defect priority "Medium"
   And I select the defect severity "High"
   And I select the defect application "App1"
   And I fill in the defect assignee with "John Doe"
   And I click the "Create Defect" button
   Then I should see the toast message "Defect created."
   And I should see "Custom Defect" in the defects list
   And the index 3 defect should have "ID" "3"
   And the index 3 defect should have "Name" "Custom Defect"
   And the index 3 defect should have "Status" "In Test"
   And the index 3 defect should have "Priority" "Medium"
   And the index 3 defect should have "Severity" "High"
   And the index 3 defect should have "Assignee" "John Doe"
   And the index 3 defect should have "Found At" "less than a minute"
   And click on the defect in index 3 and verify the title in the dialog "Custom Defect"
   And verify the defect detail dialog field "Description" is "This is a test defect description."
   And verify the defect detail dialog field "Status" is "In Test"
   And verify the defect detail dialog field "Priority" is "Medium"
   And verify the defect detail dialog field "Severity" is "High"
   And verify the defect detail dialog field "Assignee" is "John Doe"
   And verify the defect detail dialog field "Application" is "App1"
   And verify the defect detail dialog field "Attachments" is "No attachments."
   When I click the "Close" button