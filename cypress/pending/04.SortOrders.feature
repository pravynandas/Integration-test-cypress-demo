Feature: Validate Chad's, withdrawal's and asset class's sort order

   This feature mimic's user interaction from UI by making necessary data changes
   and submitting a preview request to server. The ranks are calculated locally
   using all the business conditions provided and expectation is to match the calculated
   ranks between local results and remote results.

   ########## Chad's sort order scenarios ##########
@quicktest
   Scenario Outline: Verify the sort order calculated locally matches with system logic
   Given the rank method is <method>
   When the release date is <release>
   And the data set is <data>
   Then verify the ranks calculated locally and on the portal matches
   Examples:
   | method       | release      | data                     |
   | chads        | 2020-12-30   | test_chads_pos           |
   | chads        | 2020-12-30   | test_chads_neg_top_swap  |
   | chads        | 2020-12-30   | test_chads_neg_full_swap |
   
   ########## Withdrawal's sort order scenarios ##########

   Scenario Outline: Verify the sort order calculated locally matches with system logic
   Given the rank method is <method>
   When the release date is <release>
   And the data set is <data>
   Then verify the ranks calculated locally and on the portal matches
   Examples:
   | method       | release      | data                   |
   | withdrawals  | 2020-12-30   | test_wds_pos           |
   | withdrawals  | 2020-12-30   | test_wds_neg_top_swap  |
   | withdrawals  | 2020-12-30   | test_wds_neg_full_swap |
   
   ########## Asset Class's sort order scenarios ##########

   Scenario Outline: Verify the sort order calculated locally matches with system logic
   Given the rank method is <method>
   When the release date is <release>
   And the data set is <data>
   Then verify the ranks calculated locally and on the portal matches
   Examples:
   | method       | release      | data                   |
   | asset_class  | 2020-12-30   | test_acs_pos           |
   | asset_class  | 2020-12-30   | test_acs_neg_top_swap  |
   | asset_class  | 2020-12-30   | test_acs_neg_full_swap |
