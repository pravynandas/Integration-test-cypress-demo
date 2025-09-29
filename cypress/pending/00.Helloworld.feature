Feature: Feature navigation

   Navigating the application

   Scenario: Navigate between accounts using all the options available
   Given user visit dashboard page
   And user select ACCNT_HOTMAIL account card
   And user switch to account DUMMY_AC_001
   And user switch to account ACCNT_HOTMAIL
   And user switch to account AMEX_CA_1008
   And user switch to account unknown
   Given user visit dashboard page
   And user select DUMMY_AC_001 account card
   Given user visit accounts page
   And user select ACCNT_HOTMAIL account card

   And user click action credit
   And user cancel the transaction
   And user click action debit
   And user cancel the transaction
   And user click action filter
   And user click action filter
   And user click action filter

   And user click action unlock
   And user click action unlock

    And user click button with label "Credit"
    And user cancel the transaction
    And user click button with label "Debit"
    And user cancel the transaction
#(TODO)    And user select the first transaction in list
#    And user click button with label "Update"
#(TODO)    And user select the first transaction in list
#    And user click button with label "Clone"
    And user click button with label "Show Credits Only"
    And user click button with label "Show Debits Only"
    And user click button with label "Show Both"

   Given user visit search page
   Given user visit upload page
   Given user visit listitems page
   Given user visit profile page
   And user email is nandagiri.praveen@hotmail.com
   Given user visit logout page