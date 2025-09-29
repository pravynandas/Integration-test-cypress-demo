import {Then, When} from "cypress-cucumber-preprocessor/steps";
import { POM_COMMON as POM } from '../../support/pom/common.pom';

When(`user click the menu button`, () => {
  POM.$hamburgerOpen();
});

Then(`the {word} page link should be available`, (page) => {
  POM.HAMBURGER.$linkByPage(page).should('exist');
});

Then(`button {string} should be available to click from left-menu panel`, (page) => {
  POM.HAMBURGER.$linkByPage(page).should('exist');
});

Then(`the {word} page link should not be available`, (page) => {
  POM.HAMBURGER.$linkByPage(page).should('not.exist');
});

Then(`button {string} should not be available to click from left-menu panel`, (page) => {
  POM.HAMBURGER.$linkByPage(page).should('not.exist');
});

Then(`close the menu button`, () => {
  POM.$hamburgerClose();
});