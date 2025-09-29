Feature: Dashboard Management

   Scenario: User can add new project in configuration
   Given I am on the dashboard page
   When I click the "Configuration" button
   Then Configuration dialog should be visible
   When I add new application with name "App1"
   When I click the "Close" button

