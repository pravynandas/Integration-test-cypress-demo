import { DATA_SETS } from "../fixtures/add.data";
import {
  HAMBURGER_BUTTON,
  STATE_SWITCH,
  HAMBURGER_MENU,
  CORE,
  NEXT_BUTTON,
  ADMIN,
  CAT_AND_SPANISH
} from "../support/selectors/pom.pom";
describe("Adding different funds ", function() {
  for (let set in DATA_SETS) {
    it("Adds a fund with " + set, function() {
      //Navigate to Add page
      cy.visit("/index.html");
      //cy.get(STATE_SWITCH).click();
      cy.get(HAMBURGER_BUTTON).click();
      cy.get(HAMBURGER_MENU.ADD).click();

      // add data on Core tab
      CORE.TEXT_FIELDS.map(selector => {
        cy.get(selector).type("hello");
      });

      CORE.NUMERIC_FIELDS.map(selector => {
        cy.get(selector).type("12E");
      });

      cy.get(":nth-child(3) > .jss583").click();
      cy.contains("ABC").click();

      cy.get(":nth-child(5) > .jss583").click();
      cy.contains("Balanced").click();

      cy.get(":nth-child(6) > .jss583").click();
      cy.contains("30-Year").click();

      cy.get(":nth-child(8) > .jss583").click();
      cy.contains("Bank Loan").click();

      cy.get(":nth-child(9) > .jss583").click();
      cy.contains("GIFL").click();

      cy.get(NEXT_BUTTON).click();

      //add data on Admin tab
      ADMIN.TEXT_FIELDS.map(selector => {
        cy.get(selector).type("hello");
      });

      ADMIN.NUMERIC_FIELDS.map(selector => {
        cy.get(selector).type("123");
      });

      ADMIN.DATES.map(selector => {
        cy.get(selector).type("1234-12-12");
      });

      cy.get(
        '[style="display: flex; justify-content: center;"] > :nth-child(2)'
      ).click();

      //add data on Approvals & Distribution tab
      cy.get(":nth-child(10) > .jss583").click();
      cy.contains("LC").click();

      cy.get(":nth-child(11) > .jss583").click();
      cy.contains("RETAIL").click();

      cy.get(
        '[style="display: flex; justify-content: center;"] > :nth-child(2)'
      ).click();

      cy.get(
        '[style="display: flex; justify-content: center;"] > :nth-child(2)'
      ).click();

      CAT_AND_SPANISH.NUMERIC_FIELDS.map(selector => {
        cy.get(selector).type("123");
      });

      cy.get(":nth-child(7) > .jss583").click();
      cy.contains("Balanced").click();

      cy.get(":nth-child(8) > .jss583").click();
      cy.contains("CAMBIADO").click();

      cy.get(":nth-child(9) > .jss583").click();
      cy.contains("TESTING").click();

      cy.get(":nth-child(10) > .jss583").click();
      cy.contains("Energy").click();

      cy.get(":nth-child(11) > .jss583").click();
      cy.contains("JHFOF").click();

      cy.get(
        '[style="display: flex; justify-content: center;"] > :nth-child(2)'
      ).click();

      cy.get(
        '[style="display: flex; justify-content: center;"] > :nth-child(2)'
      ).click();
    });
  }
});
