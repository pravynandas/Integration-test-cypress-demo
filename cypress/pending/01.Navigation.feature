Feature: Feature to visit all pages available from left-menu button

   This feature will validate the availability and visit pages from left-menu button.

@quicktest
   Scenario: Select a non-production release and visit each page and validate the URL
   Given user select a release "2020-12-30"
   When user click "Master Table" from left-menu panel
   Then the url should include "/index.html"
   When user click "Add Fund" from left-menu panel
   Then the url should include "/add/fund"
   When user click "Audit" from left-menu panel
   Then the url should include "/audit/funds"
   When user click "Archive" from left-menu panel
   Then the url should include "/archived/funds"
   When user click "Picklist" from left-menu panel
   Then the url should include "/picklist"
   When user click "Releases" from left-menu panel
   Then the url should include "/releases"
   When user click "Sort Order" from left-menu panel
   Then the url should include "/sort/order"


   Scenario: When non-production release is actively selected, add & sort pages are accessible
   And user click the menu button
   # And take a screenshot with name left_menu_on_non_prod_release
   Then button "Master Table" should be available to click from left-menu panel
   Then button "Audit" should be available to click from left-menu panel
   Then button "Archive" should be available to click from left-menu panel
   Then button "Picklist" should be available to click from left-menu panel
   Then button "Releases" should be available to click from left-menu panel
   Then button "Add Fund" should be available to click from left-menu panel
   Then button "Sort Order" should be available to click from left-menu panel
   Then close the menu button


   Scenario: When production release is actively selected, add & sort pages are NOT accessible
   When user select a release "production"
   And user click the menu button
   # And take a screenshot with name left_menu_on_prod_release
   Then button "Master Table" should be available to click from left-menu panel
   Then button "Audit" should be available to click from left-menu panel
   Then button "Archive" should be available to click from left-menu panel
   Then button "Picklist" should be available to click from left-menu panel
   Then button "Releases" should be available to click from left-menu panel
   But button "Add Fund" should not be available to click from left-menu panel
   And button "Sort Order" should not be available to click from left-menu panel
   Then close the menu button
