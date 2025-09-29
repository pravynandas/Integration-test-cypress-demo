Feature: Add Fund page End to End validations

   On Add Fund page (for a selected release) verify page natigation, action buttons 
   and field errors according to business specifications.
@quicktest
   Scenario: Assert test data is loaded correctly and user is able to navigate to add fund page
   Given the fixture file fixtureFund.json is loaded
   And the fixture file pageInfo.json is loaded
   #When user visit index page
   And user select a release "2020-12-30"
   And user click "Add Fund" from left-menu panel
   Then the url should include "/add/fund"
@quicktest
   Scenario: Validate navigation between pages through top header (default is page 1)
   Given the page 1 is active, have title "Core" and visually different than others
   Then the back button contains "Back" and is disabled
   And the next button contains "Next" and is enabled
   When the page 2 is selected
   Then the page 2 is active, have title "Admin" and visually different than others
   And the back button contains "Back" and is enabled
   And the next button contains "Next" and is enabled
   When the page 3 is selected
   Then the page 3 is active, have title "Approvals and Distribution" and visually different than others
   And the back button contains "Back" and is enabled
   And the next button contains "Next" and is enabled
   When the page 4 is selected
   Then the page 4 is active, have title "Finance" and visually different than others
   And the back button contains "Back" and is enabled
   And the next button contains "Next" and is enabled
   When the page 5 is selected
   Then the page 5 is active, have title "Categorization and Spanish" and visually different than others
   And the back button contains "Back" and is enabled
   And the next button contains "Next" and is enabled
   When the page 6 is selected
   Then the page 6 is active, have title "Summary" and visually different than others
   And the back button contains "Back" and is enabled
   And the next button contains "Save" and is enabled

   Scenario: validate deafult values in summary table without any user input
   Given user did not input any data
   When the page 6 is selected
   Then verify default values for the dataset default are populated in summary table

   Scenario: validate 'field is required' error produced for all mandatory fields
   Given user did not input any data
   Then verify from pages 1 to 5 that dateset required related errors populated
   When the page 6 is selected
   Then verify dateset required related values populated in summary table
   When in add fund page, user click save button
   Then verify a dialog present with dateset required related errors
   # And take a screenshot with name add_fund_field_error_dialog_required_errors
   And click Ok to close the error dialog

   Scenario: validate 'field is required' errors are gone when valid data given
   Given user populate data from pages 1 to 5 to supress dateset required related errors and verify no errors populated
   When the page 6 is selected
   Then verify default values for the dataset required are populated in summary table
   When in add fund page, user click save button
   Then no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog


   Scenario: When Risk Category is 'Target Risk', 'Rank' (in page 1) and 'Family Code' (in page 2) should be required
   Given the page 1 is selected
   Then verify page 1 is active
   When user type "Target Risk" in field "Risk Category"
   And in add fund page, user click next button
   # Since Rank is empty by default, error is expected for Rank field while continue staying on page 1
   Then verify page 1 is active
   And verify "Field is required" error message is displayed for following fields
   | Rank |
   And verify no error message is displayed for any other field on the page
   
   When the page 2 is selected
   And in add fund page, user click next button
   # Since Family Code is empty by default, error is expected for Family Code field while continue staying on page 1
   Then verify page 2 is active
   And verify "Field is required" error message is displayed for following fields
   | Family Code |
   And verify no error message is displayed for any other field on the page

   When the page 6 is selected
   And in add fund page, user click save button
   Then verify above errors pop-up preventing user from saving the fund
   # And take a screenshot with name add_fund_field_error_dialog_custom_errors_RC_TR
   And click Ok to close the error dialog
   
   When the page 1 is selected
   Then verify page 1 is active
   When user type "1st" in field "Rank"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 2 is active
   When user type "LR" in field "Family Code"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 3 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 4 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 5 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   
   Then verify page 6 is active
   #TODO: verify the above updated information is present in summary table
   When in add fund page, user click save button
   And no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog
   


   Scenario: When Risk Category is 'Target Date', 'Min Date/Max Date/Family Code' (in page 2) should be required
   Given the page 1 is selected
   Then verify page 1 is active
   When user type "Target Date" in field "Risk Category"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 2 is active
   And in add fund page, user click next button
   And verify "Field is required" error message is displayed for following fields
   | Min Date |
   | Max Date |
   | Family Code |
   And verify no error message is displayed for any other field on the page

   When the page 6 is selected
   And in add fund page, user click save button
   Then verify above errors pop-up preventing user from saving the fund
   # And take a screenshot with name add_fund_field_error_dialog_custom_errors_RC_TD
   And click Ok to close the error dialog
   
   When the page 1 is selected
   Then verify page 1 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 2 is active
   When user type "2063-01-01" in field "Min Date"
   When user type "2067-12-31" in field "Max Date"
   When user type "AM" in field "Family Code"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 3 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 4 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 5 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   
   Then verify page 6 is active
   #TODO: verify the above updated information is present in summary table
   When in add fund page, user click save button
   And no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog
   



   Scenario: When Manulife House Category is 'Guaranteed Accounts', 'Rank' (in page 1) should be required
   Given the page 1 is selected
   Then verify page 1 is active
   When user type "Guaranteed Accounts" in field "Manulife House Category"
   And in add fund page, user click next button
   Then verify page 1 is active
   And verify "Field is required" error message is displayed for following fields
   | Rank |
   And verify no error message is displayed for any other field on the page

   When the page 6 is selected
   And in add fund page, user click save button
   Then verify above errors pop-up preventing user from saving the fund
   # And take a screenshot with name add_fund_field_error_dialog_custom_errors_MHC_GIA
   And click Ok to close the error dialog
   
   When the page 1 is selected
   Then verify page 1 is active
   When user type "1st" in field "Rank"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 2 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 3 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 4 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 5 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   
   Then verify page 6 is active
   #TODO: verify the above updated information is present in summary table
   When in add fund page, user click save button
   And no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog
   





   Scenario: When Closed to New Business is 'Y', 'Closed to New Business Date' (in page 3) should be required
   Given the page 3 is selected
   Then verify page 3 is active
   When user type "Y" in field "Closed to New Business"
   And in add fund page, user click next button
   And verify "Field is required" error message is displayed for following fields
   | Closed to New Business Date |
   And verify no error message is displayed for any other field on the page

   When the page 6 is selected
   And in add fund page, user click save button
   Then verify above errors pop-up preventing user from saving the fund
   # And take a screenshot with name add_fund_field_error_dialog_custom_errors_CNB_Y
   And click Ok to close the error dialog
   
   When the page 1 is selected
   Then verify page 1 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 2 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 3 is active
   When user type "2020-12-30" in field "Closed to New Business Date"
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 4 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   Then verify page 5 is active
   And verify no error message is displayed for any other field on the page
   And in add fund page, user click next button
   
   Then verify page 6 is active
   #TODO: verify the above updated information is present in summary table
   When in add fund page, user click save button
   And no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog
   





   Scenario: validate 'minimum Length' error produced for all mandatory fields
   Given user did not input any data
   Then verify from pages 1 to 5 that dateset minLength related errors populated
   When the page 6 is selected
   Then verify dateset minLength related values populated in summary table
   When in add fund page, user click save button
   Then verify a dialog present with dateset minLength related errors
   # And take a screenshot with name add_fund_field_error_dialog_minLen_errors
   And click Ok to close the error dialog

   Scenario: validate 'minimum Length' errors are gone when valid data given
   Given user populate data from pages 1 to 5 to supress dateset minLength related errors and verify no errors populated
   When the page 6 is selected
   Then verify default values for the dataset minLength are populated in summary table
   When in add fund page, user click save button
   Then no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog


   Scenario: validate 'max length' error produced for all mandatory fields
   Given user did not input any data
   Then verify from pages 1 to 5 that dateset maxLength related errors populated
   When the page 6 is selected
   Then verify dateset maxLength related values populated in summary table
   When in add fund page, user click save button
   Then verify a dialog present with dateset maxLength related errors
   # And take a screenshot with name add_fund_field_error_dialog_maxLen_errors
   And click Ok to close the error dialog

   Scenario: validate 'max length' errors are gone when valid data given
   Given user populate data from pages 1 to 5 to supress dateset maxLength related errors and verify no errors populated
   When the page 6 is selected
   Then verify default values for the dataset maxLength are populated in summary table
   When in add fund page, user click save button
   Then no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog


   Scenario: validate 'no spaces are allowed' error produced for all mandatory fields
   Given user did not input any data
   Then verify from pages 1 to 5 that dateset noSpaces related errors populated
   When the page 6 is selected
   Then verify dateset noSpaces related values populated in summary table
   When in add fund page, user click save button
   Then verify a dialog present with dateset noSpaces related errors
   # And take a screenshot with name add_fund_field_error_dialog_noSpaces_errors
   And click Ok to close the error dialog

   Scenario: validate 'no spaces are allowed' errors are gone when valid data given
   Given user populate data from pages 1 to 5 to supress dateset noSpaces related errors and verify no errors populated
   When the page 6 is selected
   Then verify default values for the dataset noSpaces are populated in summary table
   When in add fund page, user click save button
   Then no error pop-up is present and user receive fund save confirmation dialog
   And user chose cancel button on the fund save confirmation dialog


   # #TODO: populate optional data and all the pages and verify the content in summary table

   # #TODO: Update information to match fixtureFund.json data.
   # Scenario: Fill all the information and save the fund
   # Given the page 1 is selected
   # And verify page 1 is active
   # #Rebranded Retail Sub-Account Name * - 
   # When user type "Test Fund 369" in field "Rebranded Retail Sub-Account Name"
   # #Underlying Investment * - 
   # And user type "Test Fund 369" in field "Underlying Investment"
   # #Share Class - Picklist
   # And user type "S" in field "Share Class"
   # #Manulife House Category * - 
   # And user type "Large Cap Growth" in field "Manulife House Category"
   # #Primary Index * - Picklist
   # And user type "S&P 500" in field "Primary Index"
   # #Secondary Index - Picklist
   # And user type "S&P 500" in field "Secondary Index"
   # #Morningstart Category * - Picklist
   # And user type "Large Growth" in field "Morningstar Category"
   # #Risk Category * - Picklist
   # And user type "Growth" in field "Risk Category"
   # #** CONDITIONAL 01 **
   # #Rank - 
   # #And user type "" in field "Rank"
   # #Investment ID USA * - 
   # And user type "CFI" in field "Investment ID USA"
   # #Investment ID NY * - 
   # And user type "NRL" in field "Investment ID NY"
   # #** LINKED 01 **
   # #Sub-Adviser/Fund Manager - Picklist
   # #And user type "American Century Investment Management, Inc." in field "Sub-Adviser/Fund Manager"
   # And in add fund page, user click next button

   # Then verify page 2 is active
   # #Ticker - 
   # When user type "TXYS" in field "Ticker"
   # #SECIDs - 
   # And user type "TXYS" in field "SECIDs"
   # #CUSIP # (USA only) - 
   # And user type "36F87S4X" in field "CUSIP # (USA only)"
   # #US Sub Account Date - date in yyyy-mm-dd format
   # And user type "2020-12-30" in field "US Sub Account Date"
   # #NY Sub Account Date - date in yyyy-mm-dd format
   # And user type "2020-12-30" in field "NY Sub Account Date"
   # #Underlying Date - date in yyyy-mm-dd format
   # And user type "2020-12-30" in field "Underlying Date"
   # #** LINKED 01 **
   # #Fund Manager Code - Picklist
   # And user type "M57" in field "Fund Manager Code"
   # #** LINKED 01 **
   # #Manager Short Name - Picklist
   # #And user type "American Century" in field "Manager Short Name"
   # #10 Character Code (USA/NY) - string
   # And user type "TestFnd369" in field "10 Character Code (USA/NY)"
   # #30 Character Name/Web Name (USA/NY) - string
   # And user type "Test Fund Access369" in field "30 Character Name/Web Name (USA/NY)"
   # #3 Digit Numeric Code NY - 3 digit code
   # And user type "369" in field "3 Digit Numeric Code NY"
   # #3 Digit Numeric Code USA - 3 digit code
   # And user type "369" in field "3 Digit Numeric Code USA"
   # #** CONDITIONAL 02 **
   # #Max Date - date in yyyy-mm-dd format
   # #And user type "" in field "Max Date"
   # #** CONDITIONAL 02 **
   # #Min Date - date in yyyy-mm-dd format
   # #And user type "" in field "Min Date"
   # #** CONDITIONAL 02 **
   # #Family Code - 
   # #And user type "" in field "Family Code"
   # And in add fund page, user click next button
   
   # Then verify page 3 is active
   # #TODO: Check field capture
   # #Competing Fund - multi select [N, F, J, A] - & seperated
   # And user type "F&J" in field "Competing Fund"
   # #NML Selector - [Hybrid, NML, NA]
   # And user type "NA" in field "NML Selector"
   # #FSW - Picklist
   # And user type "LC" in field "FSW"
   # #Retail/Sub-advised - [Retail, Sub-advised, NA]
   # And user type "Retail" in field "Retail/Sub-advised"
   # #Raymond James - [Y (yes), N (No)]
   # And user type "N" in field "Raymond James"
   # #ESG Fund - [Y (yes), N (No)]
   # And user type "N" in field "ESG Fund"
   # #QDIA - [Y (yes), N (No), O (Other)]
   # And user type "N" in field "QDIA"
   # #Merrill Lynch Approved - [Y (yes), N (No)]
   # And user type "N" in field "Merrill Lynch Approved"
   # #Wilshire Approved - [Y (yes), N (No)]
   # And user type "N" in field "Wilshire Approved"
   # #Closed to New Business - [Y (yes), N (No)]
   # And user type "Y" in field "Closed to New Business"
   # #** CONDITIONAL 03 **
   # #Closed to New Business Date - date in yyyy-mm-dd format
   # And user type "2020-12-30" in field "Closed to New Business Date"
   # And in add fund page, user click next button
   
   # Then verify page 4 is active
   # #AMC(%) - value in percentage
   # When user type "0.01" in field "AMC"
   # #STA(%) - value in percentage
   # And user type "0.02" in field "STA"
   # #12b1(%) - value in percentage
   # And user type "0.03" in field "12b1"
   # #Other & Other Revenue Combined(%) - value in percentage
   # And user type "0.04" in field "Other & Other Revenue Combined"
   # #Sub-advisory (%) - value in percentage
   # And user type "0.06" in field "Sub-advisory"
   # #** LINKED 02 **
   # #Retail/Venture Selector (USA) * - [B, R, I, G, S, NA]
   # And user type "B" in field "Retail/Venture Selector (USA)"
   # #** LINKED 02 **
   # #Retail/Venture Selector (NY) * - [B, R, I, G, S, NA]
   # #And user type "B" in field "Retail/Venture Selector (NY)"
   # #Passive Options - [Y (yes), N (No)]
   # And user type "N" in field "Passive Options"
   # #JH Owned & Managed - [Y (yes), N (No)]
   # And user type "N" in field "JH Owned & Managed"
   # #Affiliation * - [Y (yes), N (No)]
   # And user type "N" in field "Affiliation"
   # And in add fund page, user click next button
   
   # Then verify page 5 is active
   # #Fund Name Spanish - string
   # When user type "Fondo de prueba 369" in field "Fund Name Spanish"
   # #Underlying Investment Spanish - string
   # And user type "Fondo de prueba 369" in field "Underlying Investment Spanish"
   # #** LINKED 03 **
   # #English Asset Class * - Picklist
   # And user type "Balanced" in field "English Asset Class"
   # #** LINKED 03 **
   # #Spanish Asset Class * - Picklist
   # #And user type "Equilibrada" in field "Spanish Asset Class"
   # #Asset Matrix * - Picklist
   # And user type "9 Matrix, High - Long" in field "Asset Matrix"
   # #ICWeb Category * - Picklist
   # And user type "Natural Resources" in field "ICWeb Category"
   # #Fredom Category - Picklist [RET, JHVEN, JHMM, JHFOF, NA]
   # And user type "JHVEN" in field "Fredom Category"
   # #JHI Fund Code - string
   # And user type "JHF369" in field "JHI Fund Code"
   # #RPS Fund Code - string
   # And user type "ET369" in field "RPS Fund Code"
   # #RPS Fund Code NY - string
   # And user type "DT369" in field "RPS Fund Code NY"
   # #Merrill Lynch Covered - [Y (yes), N (No)]
   # And user type "N" in field "Merrill Lynch Covered"
   # And in add fund page, user click next button
   
   # Then verify page 6 is active
   # When in add fund page, user click save button
   # Then no error pop-up is present and user receive fund save confirmation dialog
   # And user chose Submit button on the fund save confirmation dialog


   # Scenario: 20-E2E-All-01-AddFund/#02 - Valition of the new fund in Master Table.
   # Given user select a release "2020-12-30"
   # And verify value "Test Fund 369" under column "Rebranded Retail Sub-Account Name" for fund "CFI" is highlighted in green
   # And verify value "Test Fund 369" under column "Underlying Investment" for fund "CFI" is highlighted in green
   # And verify value "American Century Investment Management, Inc." under column "Sub-Adviser/Fund Manager" for fund "CFI" is highlighted in green
   # And verify value "S" under column "Share Class" for fund "CFI" is highlighted in green
   # And verify value "Large Cap Growth" under column "Manulife House Category" for fund "CFI" is highlighted in green
   # And verify value "S&P 500" under column "Primary Index" for fund "CFI" is highlighted in green
   # And verify value "S&P 500" under column "Secondary Index" for fund "CFI" is highlighted in green
   # And verify value "Large Growth" under column "Morningstar Category" for fund "CFI" is highlighted in green
   # And verify value "Growth" under column "Risk Category" for fund "CFI" is highlighted in green
   # And verify value "CFI" under column "Investment ID USA" for fund "CFI" is highlighted in green
   # And verify value "NRL" under column "Investment ID NY" for fund "CFI" is highlighted in green
   # And verify value "TXYS" under column "Ticker" for fund "CFI" is highlighted in green
   # And verify value "TXYS" under column "SECIDs" for fund "CFI" is highlighted in green
   # And verify value "36F87S4X" under column "CUSIP # (USA only)" for fund "CFI" is highlighted in green
   # And verify value "2020-12-30" under column "US Sub Account Date" for fund "CFI" is highlighted in green
   # And verify value "2020-12-30" under column "NY Sub Account Date" for fund "CFI" is highlighted in green
   # And verify value "2020-12-30" under column "Underlying Date" for fund "CFI" is highlighted in green
   # And verify value "American Century" under column "Manager Short Name" for fund "CFI" is highlighted in green
   # And verify value "M57" under column "Fund Manager Code" for fund "CFI" is highlighted in green
   # And verify value "TestFnd369" under column "10 Character Code (USA/NY)" for fund "CFI" is highlighted in green
   # And verify value "Test Fund Access369" under column "30 Character Name/Web Name (USA/NY)" for fund "CFI" is highlighted in green
   # And verify value "369" under column "3 Digit Numeric Code USA" for fund "CFI" is highlighted in green
   # And verify value "369" under column "3 Digit Numeric Code NY" for fund "CFI" is highlighted in green
   # And verify value "null" under column "Min Date" for fund "CFI" is highlighted in green
   # And verify value "null" under column "Max Date" for fund "CFI" is highlighted in green
   # And verify value "Retail" under column "Retail/Sub-advised" for fund "CFI" is highlighted in green
   # And verify value "LC" under column "FSW" for fund "CFI" is highlighted in green
   # And verify value "N" under column "QDIA" for fund "CFI" is highlighted in green
   # And verify value "Y" under column "Closed to New Business" for fund "CFI" is highlighted in green
   # And verify value "2020-12-30" under column "Closed to New Business Date" for fund "CFI" is highlighted in green
   # And verify value "F&J" under column "Competing Fund" for fund "CFI" is highlighted in green
   # And verify value "NA" under column "NML Selector" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Merrill Lynch Approved" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Wilshire Approved" for fund "CFI" is highlighted in green
   # And verify value "N" under column "ESG Fund" for fund "CFI" is highlighted in green
   # And verify value "0.01" under column "AMC" for fund "CFI" is highlighted in green
   # And verify value "0.02" under column "STA" for fund "CFI" is highlighted in green
   # And verify value "0.03" under column "12b1" for fund "CFI" is highlighted in green
   # And verify value "0.04" under column "Other & Other Revenue Combined" for fund "CFI" is highlighted in green
   # And verify value "0.06" under column "Sub-advisory" for fund "CFI" is highlighted in green
   # And verify value "B" under column "Retail/Venture Selector (USA)" for fund "CFI" is highlighted in green
   # And verify value "B" under column "Retail/Venture Selector (NY)" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Passive Options" for fund "CFI" is highlighted in green
   # And verify value "N" under column "JH Owned & Managed" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Affiliation" for fund "CFI" is highlighted in green
   # And verify value "Fondo de prueba 369" under column "Fund Name Spanish" for fund "CFI" is highlighted in green
   # And verify value "Fondo de prueba 369" under column "Underlying Investment Spanish" for fund "CFI" is highlighted in green
   # And verify value "Balanced" under column "English Asset Class" for fund "CFI" is highlighted in green
   # And verify value "Equilibrada" under column "Spanish Asset Class" for fund "CFI" is highlighted in green
   # And verify value "9 Matrix, High - Long" under column "Asset Matrix" for fund "CFI" is highlighted in green
   # #TODO: find out which value will the new fund get before asserting
   # #And verify value "385" under column "Chad's Risk" for fund "CFI" is highlighted in green
   # #And verify value "340" under column "Withdrawal Sort Order" for fund "CFI" is highlighted in green
   # #And verify value "121" under column "Asset Class Risk Order" for fund "CFI" is highlighted in green
   # And verify value "Natural Resources" under column "ICWeb Category" for fund "CFI" is highlighted in green
   # And verify value "JHVEN" under column "Fredom Category" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Raymond James" for fund "CFI" is highlighted in green
   # And verify value "null" under column "Family Code" for fund "CFI" is highlighted in green
   # And verify value "JHF369" under column "JHI Fund Code" for fund "CFI" is highlighted in green
   # And verify value "ET369" under column "RPS Fund Code" for fund "CFI" is highlighted in green
   # And verify value "DT369" under column "RPS Fund Code NY" for fund "CFI" is highlighted in green
   # And verify value "N" under column "Merrill Lynch Covered" for fund "CFI" is highlighted in green