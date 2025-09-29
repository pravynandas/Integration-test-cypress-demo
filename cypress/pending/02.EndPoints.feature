Feature: Feature to visit the springboot endpoints and validate the response

   This feature will visit several endpoints exposed by the Springboot application controllers
   and validate their responses.
   Note: Release "Release Cypress (2020-12-30)" created as part of setup.

   ########## ReleaseController ##########

   Scenario: Verify get/all responds with at least 1 (default Release) entry
   Given the controller is "release"
   When user visit the endpoint "get/all"
   Then the response should be not null and have a response node
   And the response should not be empty
   And the response should be at least 1

   Scenario: Verify duplicate release cannot be created with existing date or title
   When user visit the endpoint "date/available?release=2020-12-30"
   Then the response should be not null and have a response node
   And the response should equal boolean false
   When user visit the endpoint "title/available?title=Release Cypress"
   Then the response should be not null and have a response node
   And the response should equal boolean false

   Scenario: Verify new release can be created with new date or title
   When user visit the endpoint "date/available?release=2030-12-31"
   Then the response should be not null and have a response node
   And the response should equal boolean true
   When user visit the endpoint "title/available?title=ReleaseCypress"
   Then the response should be not null and have a response node
   And the response should equal boolean true

   ########## ProductionController ##########

   Scenario: Visit various endpoints in ProductionController
   Given the controller is "production"
   When user visit the endpoint "get/funds"
   Then the response should be not null and have a response node
   And the response should not be empty
   And the response should be at least 510

   ########## AuditController ##########
@quicktest
   Scenario: Visit various endpoints in AuditController
   Given the controller is "audit"
   When user visit the endpoint "get/funds"
   Then the response should be not null and have a response node
   And the response should be empty

   ########## ArchiveController ##########

   Scenario: Visit various endpoints in ArchiveController
   Given the controller is "archive"
   When user visit the endpoint "get/funds"
   Then the response should be not null and have a response node
   And the response should not be empty

   ########## PicklistController ##########
   
   Scenario: Visit various endpoints in PicklistController
   Given the controller is "picklist"
   When user visit the endpoint "get/all"
   Then the response should be not null and have a response node
   And the response should not be empty

   ########## SnapshotController ##########
   
   Scenario: Visit various endpoints in SnapshotController
   Given the controller is "snapshot"
   When user visit the endpoint "get/funds/2020-12-30"
   Then the response should be not null and have a response node
   And the response should be at least 510
   
   ########## SortOrderController ##########

   Scenario: Validate the chad's order for default release
   Given the controller is "sortorder"
   When user visit the endpoint "get/all/2020-12-30/chads_risk"
   Then the response should be not null and have a response node
   And the response contains 3 children
   And the response contains at least 10 categories
   And the response contains at least 15 td_family_codes
   And the response contains at least 4 tr_family_codes

   Scenario: Validate the withdrawal's order for default release
   When user visit the endpoint "get/all/2020-12-30/withdrawal_order_number"
   Then the response should be not null and have a response node
   And the response contains 3 children
   And the response contains at least 10 categories
   And the response contains at least 15 td_family_codes
   And the response contains at least 4 tr_family_codes

   Scenario: Validate the asset class's order for default release
   When user visit the endpoint "get/all/2020-12-30/asset_class_order"
   Then the response should be not null and have a response node
   And the response contains 1 children
   And the response contains 30 categories

   Scenario: Validate the preview for default chad's sort order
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

   Scenario: Validate the preview for default withdrawal's sort order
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

   Scenario: Validate the preview for default Asset Class's sort order
   When user visit the endpoint "previewsave/order" with custom parameter headers
   And parameters being
   | releaseDate     | 2020-12-30                                                                        |
   | flag            | preview                                                                           |
   | riskType        | asset_class_order                                                                 |
   | categoryOrder   | 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30  |
   Then the response should be not null and have a response node
   And the response should be at least 500