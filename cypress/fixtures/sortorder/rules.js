rules = {
    filters: {
        asset_class: {
            GIFL_V3: {
                name: "Guaranteed Income Feature",
                col: "icweb_category",
                orderOn: "rank",
                byFamCode: {
                    V3: {
                        name: "G.I.F.L V3",
                        col: "manulife_house_category",
                    },
                },
            },
            LCV: {
                name: 115,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            LCB: {
                name: 124,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            LCG: {
                name: 118,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MCV: {
                name: 128,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MCB: {
                name: 133,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MCG: {
                name: 129,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            SCV: {
                name: 121,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            SCB: {
                name: 139,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            SCG: {
                name: 131,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            IGV: {
                name: 135,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            IGB: {
                name: 126,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            IGG: {
                name: 120,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            SPL: {
                name: 123,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            SEC: {
                name: 130,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            BAL: {
                name: 114,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            TD: {
                name: 396,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                byFamCode: {
                    TDRT: {
                        name: "Target-Date Retirement",
                        col: "morningstar_category",
                    },
                    TD10: {
                        name: "Target-Date 2000-2010",
                        col: "morningstar_category",
                    },
                    TD15: {
                        name: "Target-Date 2015",
                        col: "morningstar_category",
                    },
                    TD20: {
                        name: "Target-Date 2020",
                        col: "morningstar_category",
                    },
                    TD25: {
                        name: "Target-Date 2025",
                        col: "morningstar_category",
                    },
                    TD30: {
                        name: "Target-Date 2030",
                        col: "morningstar_category",
                    },
                    TD35: {
                        name: "Target-Date 2035",
                        col: "morningstar_category",
                    },
                    TD40: {
                        name: "Target-Date 2040",
                        col: "morningstar_category",
                    },
                    TD45: {
                        name: "Target-Date 2045",
                        col: "morningstar_category",
                    },
                    TD50: {
                        name: "Target-Date 2050",
                        col: "morningstar_category",
                    },
                    TD55: {
                        name: "Target-Date 2055",
                        col: "morningstar_category",
                    },
                    TD60: {
                        name: "Target-Date 2060+",
                        col: "morningstar_category",
                    },
                },
            },
            TR: {
                name: 395,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                byFamCode: {
                    AG: {
                        name: "Allocation--85%+ Equity",
                        col: "morningstar_category",
                    },
                    GR: {
                        name: "Allocation--70% to 85% Equity",
                        col: "morningstar_category",
                    },
                    GI: {
                        name: "Allocation--50% to 70% Equity",
                        col: "morningstar_category",
                    },
                    IN: {
                        name: "Allocation--30% to 50% Equity",
                        col: "morningstar_category",
                    },
                    CO: {
                        name: "Allocation--15% to 30% Equity",
                        col: "morningstar_category",
                    },
                },
            },
            HST: {
                name: 134,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MST: {
                name: 136,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            LST: {
                name: 132,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            GST: {
                name: 141,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            HIT: {
                name: 125,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MIT: {
                name: 119,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            LIT: {
                name: 117,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            GIT: {
                name: 137,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            HLT: {
                name: 140,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            MLT: {
                name: 142,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            GLT: {
                name: 116,
                col: "manulife_house_category_id",
                orderOn: "rebranded_retail_sub_account_name",
            },
            GIA: {
                name: 113,
                col: "manulife_house_category_id",
                orderOn: "rank",
            },
        },
        common: {
            TD: {
                name: 396,
                col: "risk_category_id",
                orderOn: "max_date",
                byFamCode: {
                    AM: {
                        name: "AM",
                        col: "family_code",
                    },
                    AF: {
                        name: "AF",
                        col: "family_code",
                    },
                    BR: {
                        name: "BR",
                        col: "family_code",
                    },
                    RL: {
                        name: "RL",
                        col: "family_code",
                    },
                    RM: {
                        name: "RM",
                        col: "family_code",
                    },
                    RC: {
                        name: "RC",
                        col: "family_code",
                    },
                    JP: {
                        name: "JP",
                        col: "family_code",
                    },
                    MF: {
                        name: "MF",
                        col: "family_code",
                    },
                    MA: {
                        name: "MA",
                        col: "family_code",
                    },
                    MC: {
                        name: "MC",
                        col: "family_code",
                    },
                    MM: {
                        name: "MM",
                        col: "family_code",
                    },
                    SS: {
                        name: "SS",
                        col: "family_code",
                    },
                    TR: {
                        name: "TR",
                        col: "family_code",
                    },
                    TC: {
                        name: "TC",
                        col: "family_code",
                    },
                    VG: {
                        name: "VG",
                        col: "family_code",
                    },
                },
            },
            TR: {
                name: 395,
                col: "risk_category_id",
                orderOn: "rank",
                byFamCode: {
                    LS: {
                        name: "LS",
                        col: "family_code",
                    },
                    LM: {
                        name: "LM",
                        col: "family_code",
                    },
                    LV: {
                        name: "LV",
                        col: "family_code",
                    },
                    LR: {
                        name: "LR",
                        col: "family_code",
                    },
                },
            },
            GIFL_V12: {
                name: "Guaranteed Income Feature",
                col: "icweb_category",
                orderOn: "rank",
                byFamCode: {
                    V12: {
                        name: "G.I.F.L V1&2",
                        col: "manulife_house_category",
                    },
                },
            },
            GIFL_V3: {
                name: "Guaranteed Income Feature",
                col: "icweb_category",
                orderOn: "rank",
                byFamCode: {
                    V3: {
                        name: "G.I.F.L V3",
                        col: "manulife_house_category",
                    },
                },
            },
            GIA: {
                name: "Guaranteed Accounts",
                col: "icweb_category",
                orderOn: "rank",
            },
            CO: {
                name: 402,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                exclude: {
                    0: {
                        name: "Guaranteed Income Feature",
                        col: "icweb_category",
                    },
                    1: {
                        name: "Guaranteed Accounts",
                        col: "icweb_category",
                    }
                },
            },
            IN: {
                name: 401,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                exclude: {
                    0: {
                        name: "Guaranteed Income Feature",
                        col: "icweb_category",
                    },
                    1: {
                        name: "Guaranteed Accounts",
                        col: "icweb_category",
                    }
                },
            },
            GI: {
                name: 400,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                exclude: {
                    0: {
                        name: "Guaranteed Income Feature",
                        col: "icweb_category",
                    },
                    1: {
                        name: "Guaranteed Accounts",
                        col: "icweb_category",
                    }
                },
            },
            GR: {
                name: 399,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                exclude: {
                    0: {
                        name: "Guaranteed Income Feature",
                        col: "icweb_category",
                    },
                    1: {
                        name: "Guaranteed Accounts",
                        col: "icweb_category",
                    }
                },
            },
            AG: {
                name: 398,
                col: "risk_category_id",
                orderOn: "rebranded_retail_sub_account_name",
                exclude: {
                    0: {
                        name: "Guaranteed Income Feature",
                        col: "icweb_category",
                    },
                    1: {
                        name: "Guaranteed Accounts",
                        col: "icweb_category",
                    }
                },
            },
        },
    },
    filter_orderBy: {
        chads: {
            byRiskCats: {
                TD: "desc",
                TR: "asc",
                GIFL_V12: "asc",
                GIFL_V3: "asc",
                GIA: "asc",
                CO: "asc",
                IN: "asc",
                GI: "asc",
                GR: "asc",
                AG: "asc",
            },
        },
        withdrawals: {
            byRiskCats: {
                TD: "asc",
                TR: "desc",
                GIFL_V12: "desc",
                GIFL_V3: "desc",
                GIA: "asc",
                CO: "desc",
                IN: "desc",
                GI: "desc",
                GR: "desc",
                AG: "desc",
            },
        },
        asset_class: {
            byRiskCats: {
                GIFL_V3: "asc",
                LCV: "desc",
                LCB: "desc",
                LCG: "desc",
                MCV: "desc",
                MCB: "desc",
                MCG: "desc",
                SCV: "desc",
                SCB: "desc",
                SCG: "desc",
                IGV: "desc",
                IGB: "desc",
                IGG: "desc",
                SPL: "desc",
                SEC: "desc",
                BAL: "desc",
                TD: "desc",
                TR: "desc",
                HST: "desc",
                MST: "desc",
                LST: "desc",
                GST: "desc",
                HIT: "desc",
                MIT: "desc",
                LIT: "desc",
                GIT: "desc",
                HLT: "desc",
                MLT: "desc",
                GLT: "desc",
                GIA: "asc",
            },
        },
    },
}