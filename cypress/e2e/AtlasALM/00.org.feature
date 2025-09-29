Feature: Organization Management

   Create test checking account and perform some transactions

   Background: Authenticate requests
   
   Scenario: User can create and select a guest organization
   Given I am on the organization setup page
   When I fill in the organization name with "My Test Org"
   And I click the "Create Organization" button
   Then I should see the toast message "Organization Created"
   And I should be on the "/dashboard" page
   # And the current organization should be "Org: My Test Org"

