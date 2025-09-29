Feature: Picklist page validations

   This feature tests the availability, accessibility and management of picklist items.

@quicktest

   Scenario: Navigate to Picklist page and smoke test (verify scrolleability)
   # Given user visit index page
   Given user go to the picklist page     
   When user select "Sub-Adviser/Fund Manager" from picklist dropdown
   #Then verify an entry "M57" is "listed" under the column "Manager Code"
   And verify an entry "DFA" is "listed" under the column "Short Name"
   #And verify an entry "NA" is "listed" under the column "Fund Manager"
   And verify an entry "XYZ" is "not listed" under the column "Fund Manager"

   Scenario: Validate know field entries for each picklist item
   # And take a screenshot with name picklist_before_start_of_test
   Given user go to the picklist page
   When user select "Asset Class" from picklist dropdown
   #And verify an entry "Domestic Fixed Income" is "listed" under the column "English Name"
   #And verify an entry "Opción de Ingreso Garantizado" is "listed" under the column "Spanish Name"
   And verify an entry "NA" is "listed" under the column "English Name"
   And verify an entry "XYZ" is "not listed" under the column "English Name"

   When user select "Asset Matrix" from picklist dropdown
   Then verify an entry "1 Matrix" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Competing Fund" from picklist dropdown
   #Then verify an entry "F" is "listed" under the column "Name"
   And verify an entry "J" is "listed" under the column "Name"
   And verify an entry "NA" is "not listed" under the column "Name"

   When user select "Fredom Category" from picklist dropdown
   Then verify an entry "RET" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"
   
   When user select "FSW" from picklist dropdown
   #Then verify an entry "LR" is "listed" under the column "Name"
   And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "ICWeb Category" from picklist dropdown
   Then verify an entry "Energy" is "listed" under the column "Name"
   #And verify an entry "Utilities" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Manulife House Category" from picklist dropdown
   #Then verify an entry "Specialty" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "G.I.F.L V3" is "listed" under the column "Name"
   And verify an entry "xyz" is "not listed" under the column "Name"

   When user select "Morningstar Category" from picklist dropdown
   Then verify an entry "Target-Date 2000-2010" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "NML Selector" from picklist dropdown
   #Then verify an entry "Hybrid" is "listed" under the column "Name"
   And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Primary Index" from picklist dropdown
   Then verify an entry "Bloomberg Barclays Global Aggregate" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Retail/Sub-advised" from picklist dropdown
   Then verify an entry "Retail" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Retail/Venture Selector (USA)" from picklist dropdown
   #Then verify an entry "R" is "listed" under the column "Name"
   And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Risk Category" from picklist dropdown
   Then verify an entry "Aggressive Growth" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Secondary Index" from picklist dropdown
   #Then verify an entry "S&P 500" is "listed" under the column "Name"
   And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Share Class" from picklist dropdown
   Then verify an entry "n/a" is "listed" under the column "Name"
   #And verify an entry "NA" is "listed" under the column "Name"
   And verify an entry "XYZ" is "not listed" under the column "Name"

   When user select "Family Code" from picklist dropdown
   #Then verify an entry "AM" is "listed" under the column "Code"
   #And verify an entry "VG" is "listed" under the column "Code"
   And verify an entry "Target Risk" is "listed" under the column "Picklist ID"
   And verify an entry "NA" is "not listed" under the column "Picklist ID"

@quicktest
   Scenario: Validate checkbox selection and de-selection
   Given user go to the picklist page     
   And user select "Asset Class" from picklist dropdown
   Then verify Delete button is disabled
   And verify Add button is enabled
   When user click row item with value "Sector" under column "English Name" and verify row is selected
   Then verify Delete button is enabled
   And user click row item with value "Opción de Ingreso Garantizado" under column "Spanish Name" and verify row is selected
   Then verify Delete button is enabled
   And user click row item with value "Opción de Ingreso Garantizado" under column "Spanish Name" and verify row is deselected
   Then verify Delete button is disabled

   Scenario Outline: Smoke test Add and Delete model accessibility
   Given user go to the picklist page     
   Given user select <Item> from picklist dropdown
   And verify Add button is enabled
   When user click on Add button on the picklist page
   Then verify Add model "shown"
   And click on Cancel button on the Add picklist pop-up
   Then verify Add model "does not exists"
   And verify Delete button is disabled
   When user click row item with value <Value> under column <Column> and verify row is selected
   Then verify Delete button is enabled
   And user click on Delete button on the picklist page
   Then verify Delete model "shown"
   And verify the item is associated with some funds
   When click on Cancel button on the Delete picklist pop-up
   Then verify Delete model "does not exists"
   Examples:
   | Item                        | Value     | Column          |
   | "FSW"                       | "LM"      | "Name"          |
   #| "Share Class"               | "NA"      | "Name"          |
   #| "Sub-Adviser/Fund Manager"  | "Keeley"  | "Short Name"    |
   #| "Asset Class"               | "Sector"  | "English Name"  |
   #| "Family Code"               | "RC"      | "Code"          |

   Scenario: to verify an entry will not be added to system with Cancel action button
   Given user go to the picklist page     
   And user select "Sub-Adviser/Fund Manager" from picklist dropdown
   And user click on Add button on the picklist page
   When type value "Test Manager" in field "Fund Manager" on the add picklist pop-up
   And type value "MT0" in field "Manager Code" on the add picklist pop-up
   And type value "TestMng" in field "Short Name" on the add picklist pop-up
   And click on Cancel button on the add picklist pop-up
   Then verify Add model "does not exist"
   Then verify an entry "Test Manager" is "not listed" under the column "Fund Manager"

   # Scenario: Add a new item under each picklist available
   # Given user go to the picklist page
   # When user select "Asset Class" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Test Asset Class" in field "English Name" on the add picklist pop-up
   # And type value "Prueba de Clase de activos" in field "Spanish Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # And verify an entry "Test Asset Class" is "listed" under the column "English Name"
   # And verify an entry "Prueba de Clase de activos" is "listed" under the column "Spanish Name"

   # When user select "Asset Matrix" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "1 Matrix, Test" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "1 Matrix, Test" is "listed" under the column "Name"
   
   # When user select "Competing Fund" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "H" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "H" is "listed" under the column "Name"

   # When user select "Fredom Category" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "FREE" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "FREE" is "listed" under the column "Name"

   # When user select "FSW" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "XY" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "XY" is "listed" under the column "Name"

   # And user select "Sub-Adviser/Fund Manager" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Test Manager" in field "Fund Manager" on the add picklist pop-up
   # And type value "MT0" in field "Manager Code" on the add picklist pop-up
   # And type value "TestMng" in field "Short Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Test Manager" is "listed" under the column "Fund Manager"
   # And verify an entry "MT0" is "listed" under the column "Manager Code"
   # And verify an entry "TestMng" is "listed" under the column "Short Name"

   # When user select "ICWeb Category" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Test Cat" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Test Cat" is "listed" under the column "Name"

   # When user select "Manulife House Category" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Test Growth" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Test Growth" is "listed" under the column "Name"

   # When user select "Morningstar Category" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "TestStar" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "TestStar" is "listed" under the column "Name"

   # When user select "NML Selector" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "ABC" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "ABC" is "listed" under the column "Name"

   # When user select "Primary Index" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "S&P 369" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "S&P 369" is "listed" under the column "Name"

   # When user select "Retail/Sub-advised" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Mixed" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Mixed" is "listed" under the column "Name"

   # When user select "Retail/Venture Selector (USA)" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "X" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "X" is "listed" under the column "Name"

   # When user select "Risk Category" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Super Conservative" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Super Conservative" is "listed" under the column "Name"

   # When user select "Secondary Index" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "S&P 36901" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "S&P 36901" is "listed" under the column "Name"

   # When user select "Share Class" from picklist dropdown
   # And user click on Add button on the picklist page
   # And type value "Class X" in field "Name" on the add picklist pop-up
   # And click on Save button on the add picklist pop-up
   # Then verify Add model "does not exist"
   # Then verify an entry "Class X" is "listed" under the column "Name"

   # #TODO: Need some more preparation before adding a family code under target-date or target-risk
   # # When user select "Family Code" from picklist dropdown
   # # And user click on Add button on the picklist page
   # # And type value "XY" in field "Code" on the add picklist pop-up
   # # And click on Save button on the add picklist pop-up
   # # Then verify Add model "does not exist"
   # # Then verify an entry "AM" is "listed" under the column "Code"
   # # And verify an entry "Target Risk" is "listed" under the column "Picklist ID"

