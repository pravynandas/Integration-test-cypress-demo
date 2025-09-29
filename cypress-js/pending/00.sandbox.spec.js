/* eslint-disable no-console */
import helpers from '../support/helpers';
import {
    mergeWith,
    sortBy
} from 'lodash';

describe.skip("Use token from postman", () => {
    it("add token manually and bypass oAuth2", () => {
        localStorage.setItem("token", "eyJhbGciOiJSUzI1NiIsImprdSI6Imh0dHBzOi8vbWFudWxpZmUtZGV2LnVhYS5zeXMuY2FjLnByZXZpZXcucGNmLm1hbnVsaWZlLmNvbS90b2tlbl9rZXlzIiwia2lkIjoia2V5LTEiLCJ0eXAiOiJKV1QifQ.eyJqdGkiOiI3YzIxN2M5ZDBmNzQ0NTZjODAzYTUyOWY1ZWFjOTNkYSIsInN1YiI6ImFhYTU1MjdjLTc4ZWMtNDFjOS04MzM0LTE0NzEzZmRmMmE0OCIsInNjb3BlIjpbIm9wZW5pZCJdLCJjbGllbnRfaWQiOiIwNjk0MGZhMy1lNjQ1LTQzODYtOWNlYy1hY2QwYTAyM2ViZmUiLCJjaWQiOiIwNjk0MGZhMy1lNjQ1LTQzODYtOWNlYy1hY2QwYTAyM2ViZmUiLCJhenAiOiIwNjk0MGZhMy1lNjQ1LTQzODYtOWNlYy1hY2QwYTAyM2ViZmUiLCJncmFudF90eXBlIjoiYXV0aG9yaXphdGlvbl9jb2RlIiwidXNlcl9pZCI6ImFhYTU1MjdjLTc4ZWMtNDFjOS04MzM0LTE0NzEzZmRmMmE0OCIsIm9yaWdpbiI6Im1hbnVsaWZlLWFkZnMtZGV2IiwidXNlcl9uYW1lIjoiQ1E0Mjg0NDIzIiwiZW1haWwiOiJQcmF2ZWVuS3VtYXJfTmFuZGFnaXJpQGpoYW5jb2NrLmNvbSIsImF1dGhfdGltZSI6MTU3MzQ5MTc2NywicmV2X3NpZyI6IjJiMmEzNjEyIiwiaWF0IjoxNTczNDkxODU1LCJleHAiOjE1NzM1MzUwNTUsImlzcyI6Imh0dHBzOi8vbWFudWxpZmUtZGV2LnVhYS5zeXMuY2FjLnByZXZpZXcucGNmLm1hbnVsaWZlLmNvbS9vYXV0aC90b2tlbiIsInppZCI6IjVlZDhlYjdiLTNkMjctNDE5ZC1iMjQ3LTgxOWQ0ZDM0NjYwZCIsImF1ZCI6WyIwNjk0MGZhMy1lNjQ1LTQzODYtOWNlYy1hY2QwYTAyM2ViZmUiLCJvcGVuaWQiXX0.AdQKtw8qqlgBuJ9yeQUty-82EnYMXw6B7__NJZGY3Ctxun1NtUKVSr9Ry6lEws-Lgsn_R-JQ1Ul_V-IhM3u_l62BDivru1nrgAwzHnK2AtQki2Fz05sRswyeTyM2aSlyCsZHbTA_CjIE9hFoX5uHWns-7FPHqKOG4onHu1zMKx1OTFIBFG0ZxIZb4o3DuYgrh_RjG8Zayf7rHTIqVCkfmpYExBqVYkaNpbaHuZtSihH6CaFjUMrkDqwkjdJkyKwHytqvfjdtYIdHDC0RKOhQlK82kFH8HRq3GmZpbhc21FShK_n4iexT6ON3OF0kYKBJNL89P3jzXm0RNISYY2XVcg");
        cy.visit("/index.html");
    });
});

describe.skip("skip oAuth2", () => {
    it("should be able to browse", () => {
        const authHeader = "Basic MTE5Y2Y4MTI2MWVlNGFjNWI3YjQ5ZTA5M2M4ZmNlNzI6ZWEzZGRlMmMwMDdlNGVkYTliNGFkYTc1M2I0MzViYTM=";

        const options = {
            method: "POST",
            url: "https://accounts.spotify.com/api/token",
            form: true,
            body: {
                grant_type: "client_credentials"
            },
            headers: {
                Authorization: authHeader
            }
        };

        cy.request(options).then(resp => {
            localStorage.setItem("token", resp.body.access_token);
        });

        cy.visit("http://localhost:3000");
    });
});

describe.skip('login', () => {

    it('should successfully log into our app', () => {
        cy.login()
            .then((resp) => {
                return resp.body;
            })
            .then((body) => {
                const {
                    access_token,
                    expires_in,
                    id_token
                } = body;
                console.log('access_token', access_token);
                console.log('expires_in', expires_in);
                console.log('id_token', id_token);
                //        const auth0State = {
                //          nonce: '',
                //          state: 'some-random-state'
                //        };
                //        const callbackUrl = `/callback#access_token=${access_token}&scope=openid&id_token=${id_token}&expires_in=${expires_in}&token_type=Bearer&state=${auth0State.state}`;
                //        cy.visit(callbackUrl, {
                //          onBeforeLoad(win) {
                //            win.document.cookie = 'com.auth0.auth.some-random-state=' + JSON.stringify(auth0State);
                //          }
                //        });
            });
    });
});

describe.skip('issue with cy.log when combined with expect()', () => {
    it('positive', () => {
        cy.log('comment before expect()');
        expect(true).to.eq(true);
        cy.log('comment after expect()');
    });
    it('negative', () => {
        cy.log('comment before expect()');
        expect(false).to.eq(true);
        cy.log('comment after expect()');
    });
});

describe.skip('Javascript practice', () => {
    it('Iterate over plain object entries', () => {
        const node = {
            "a": {
                "keya": "vala"
            },
            "b": {
                "keyb": "valb"
            }
        };
        // eslint-disable-next-line no-unused-vars
        for (let [key, val] of Object.entries(node)) {
            for (let [k, v] of Object.entries(val)) {
                cy.log(k, v);
            }
        }
    });

    it('Iterate over plain object values', () => {
        const node = {
            "a": {
                "keya": "vala"
            },
            "b": {
                "keyb": "valb"
            }
        };
        for (let val of Object.values(node)) {
            for (let [k, v] of Object.entries(val)) {
                cy.log(JSON.stringify(val) + ',' + k + ',' + v);
            }
        }
    });

    it('Iterate over plain object keys', () => {
        const node = {
            "a": {
                "keya": "vala"
            },
            "b": {
                "keyb": "valb"
            }
        };
        for (let key in node) {
            for (let [k, v] of Object.entries(node[key])) {
                cy.log(JSON.stringify(node[key]) + ',' + k + ',' + v);
            }
        }
    });

    it('Iterate over array', () => {
        const arr = ["a", "b", {
            "key": "val"
        }];
        for (let item of arr) {
            cy.log(item);
        }
    });
});

describe.skip('custom commands', () => {
    it('custom get cy command for data-cy elements', () => {
        cy.visit('/releases');
        //below is the short form of cy.get('[data-cy=btnAddNewRelease]')
        cy.getCy('btnAddNewRelease').click();
    });
});

describe.only('read helper file(s)', () => {
    it('test', () => {
        console.log('helper->caseInsensitive(\'Hello world!\') => ', helpers.caseInsensitive('Hello world!').exec);
        console.log('helper->trimTrailingChar(\'Hello world,\', \',\') => ', helpers.trimTrailingChar('Hello world,', ','));
        console.log('helper->trimTrailingChar(\'Hello world;\', \';\') => ', helpers.trimTrailingChar('Hello world;', ';'));
        console.log('helper->trimTrailingChar(\'Hello world,\') => ', helpers.trimTrailingChar('Hello world,'));
        console.log('helper->trimTrailingChar(\'Hello world, \') => ', helpers.trimTrailingChar('Hello world, '));
        console.log('helper->trimTrailingChar(\'Hello world;\') => ', helpers.trimTrailingChar('Hello world;'));
        console.log('helper->trimTrailingChar(\'Hello world; \') => ', helpers.trimTrailingChar('Hello world; '));
    });
});

describe.skip('read fixutre(s)', () => {

    let viewEditCategories = {};
    let skeletonFund = {};

    // Note: This command cannot be moved to commands.js 
    // because it need above variable declarations made locally
    Cypress.Commands.add("evaluateJsObj", (path) => {
        //console.log('path:' + path);
        cy.readFile(path)
            .then((body) => {
                //console.log('body:' + body)
                body = body.replace('export const ', '');
                // eslint-disable-next-line no-eval
                eval(body);
            });
    });

    it('import js file from different source', () => {
        cy.fixture('fixtureFund').then((funds) => {

            cy.evaluateJsObj('./src/common/utilities/viewEditCategories.js');
            cy.evaluateJsObj('./src/common/utilities/skeletonFund.js').then(() => {

                console.log('viewEditCategories:' + viewEditCategories.core[0]);
                console.log('skeleton:' + skeletonFund.object.amc.id);

                let add_fund = funds.add_fund;
                let page1 = add_fund['page1'];
                let skeleton = skeletonFund.object;

                for (let fld in page1) {
                    let id = fld.toString();
                    if (id === 'name' || id === 'data_cy') {
                        continue;
                    }
                    console.log('id:' + id);
                    let field = page1[id];
                    let sklFld = skeleton[id];

                    let sample = field.sample;
                    let data_cy = sklFld.data_cy;
                    let type = sklFld.type;
                    let req = sklFld.required;

                    console.log('sample:' + sample);
                    console.log('data_cy:' + data_cy);
                    console.log('type:' + type);
                    console.log('req:' + req);
                }
            });
        });
    });

    it('traverse through js object', () => {
        cy.fixture('fixtureFund').then((funds) => {
            let add_fund = funds.add_fund;
            for (let pages in add_fund) {
                // skip loop if the property is from prototype
                if (!add_fund.hasOwnProperty(pages)) {
                    continue;
                }

                //skip loop for unwanted pages
                if (pages.toString() !== 'page1') {
                    continue;
                }

                console.log('Page: ' + pages.toString());

                let page = add_fund[pages];
                for (let flds in page) {
                    // skip loop if the property is from prototype
                    if (!page.hasOwnProperty(flds)) {
                        continue;
                    }

                    // your code
                    //alert(prop + " = " + obj[prop]);
                    let fld = page[flds];
                    console.log('Field: ' + flds.toString() + ' Sample: ' + fld.sample);
                }
            }
        });
    });

    it.skip('Read fixture from a folder', () => {
        cy.fixture('foo/bar').then((bar) => {
            helpers.printJSON(bar);
        });
    });

    it('Merge remote and local object using lodash merge function', () => {
        let url = `api/sortorder/get/all/2019-12-30/chads_risk`;
        cy.request(url)
            .should((resp) => {
                const response = resp.body;

                cy.fixture('sortorder/test_chads_pos.json').then((test) => {
                    // helpers.printJSON(response, 'resp:');
                    // helpers.printJSON(test, 'test:');

                    let merged = mergeWith(response, test);
                    // helpers.printJSON(merged, 'merged:');

                    let sortCats = sortBy(merged.response.categories, 'chads_order_number');
                    let sortTds = sortBy(merged.response.td_family_codes, 'chads_order_number');
                    let sortTrs = sortBy(merged.response.tr_family_codes, 'chads_order_number');

                    let objMergedAndSorted = Object.assign({
                        response: Object.assign({
                            td_family_codes: sortTds,
                            tr_family_codes: sortTrs,
                            categories: sortCats
                        })
                    });
                    helpers.printJSON(objMergedAndSorted);

                    let mergedAndSorted = [];
                    mergedAndSorted.push(sortTds);
                    mergedAndSorted.push(sortTrs);
                    mergedAndSorted.push(sortCats);
                    for (let list of mergedAndSorted) {
                        console.log(helpers.arrayKeyValuesToCsv(list, ['name', 'code']));
                        console.log(helpers.arrayKeyValuesToCsv(list, ['test_chads_order_number']));
                    }


                });

            });
    });
});