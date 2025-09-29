Attribute VB_Name = "mdlMain"
Option Explicit
Private Const sFolpath As String = "C:\Users\rnandap\Repo\FundMasterApp\ui\cypress\fixtures\sortorder\"

Public Enum EnumObjType
    TYPE_CAT
    TYPE_FAMCODE_TD
    TYPE_FAMCODE_TR
    TYPE_FAMCODE_GIFL_V12
    TYPE_FAMCODE_GIFL_V3
End Enum
Public Enum EnumRiskMethod
    CHADS
    WD
    ACS
End Enum

Sub GenerateTestCases()

    'Test if this case has test data defined
    'Call getCategoryTestOrderNumberTest(CHADS, sTestCase, "GIA")
    'Exit Sub
    
    Call GenerateTestCaseForAllMethods("pos")
    Call GenerateTestCaseForAllMethods("neg_top_swap")
    Call GenerateTestCaseForAllMethods("neg_full_swap") 'All
    
    'To generate individual cases
    'Call GenerateTestCaseForAllMethods("neg_full_swap", CHADS)
    'Call GenerateTestCaseForAllMethods("neg_full_swap", WD)
    'Call GenerateTestCaseForAllMethods("neg_full_swap", ACS)
    
End Sub

Function GenerateTestCaseForAllMethods(sTestCaseTag As String, Optional eMethod As EnumRiskMethod)
    Dim oCategories As New Categories
    Dim sTestCase As String
    
    If eMethod = CHADS Or IsMissing(eMethod) Or eMethod = 0 Then
        sTestCase = "test_chads_" & sTestCaseTag
        If oCategories.fetchRecords(sFolpath & "test_chads_pos.json", CHADS, sTestCase) <> 0 Then
            MsgBox "Error while loading records."
            Exit Function
        End If
        Call pvWriteFile(sFolpath & sTestCase & ".json", prepareCommonTestFile(oCategories), 1)
    End If
    
    If eMethod = WD Or IsMissing(eMethod) Or eMethod = 0 Then
        sTestCase = "test_wds_" & sTestCaseTag
        If oCategories.fetchRecords(sFolpath & "test_wds_pos.json", WD, sTestCase) <> 0 Then
            MsgBox "Error while loading records."
            Exit Function
        End If
        Call pvWriteFile(sFolpath & sTestCase & ".json", prepareCommonTestFile(oCategories), 1)
    End If
    
    If eMethod = ACS Or IsMissing(eMethod) Or eMethod = 0 Then
        sTestCase = "test_acs_" & sTestCaseTag
        If oCategories.fetchRecords(sFolpath & "test_acs_pos.json", ACS, sTestCase) <> 0 Then
            MsgBox "Error while loading records."
            Exit Function
        End If
        Call pvWriteFile(sFolpath & sTestCase & ".json", prepareACSFile(oCategories), 1)
    End If

End Function

Public Function prepareACSFile(oCategories As Categories) As String
''''{
''''    "response": {
''''        "categories": [
''''        {...}
''''        ],
''''        "td_family_codes": [
''''        {...}
''''        ],
''''        "tr_family_codes": [
''''        {...}
''''        ],
''''        "gifl_v3_family_codes": [
''''        {...}
''''        ]
''''    }
''''}
    Dim str As String
    
    'entry
    str = "{" & vbCrLf & _
          "    ""response"": {" & vbCrLf & _
          "        ""categories"": [" & vbCrLf
    
    'Load categories
    
    str = str & oCategories.toString(TYPE_CAT)
    
    
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""td_family_codes"": [" & vbCrLf
                  
    str = str & oCategories.toString(TYPE_FAMCODE_TD)
    
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""tr_family_codes"": [" & vbCrLf
  
    str = str & oCategories.toString(TYPE_FAMCODE_TR)
  
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""gifl_v3_family_codes"": [" & vbCrLf
    
    str = str & oCategories.toString(TYPE_FAMCODE_GIFL_V3)
    'exit
    str = str & "        ]" & vbCrLf & _
                "    }" & vbCrLf & _
                "}"
    
    prepareACSFile = str
End Function

Public Function prepareCommonTestFile(oCategories As Categories) As String
''''{
''''    "response": {
''''        "td_family_codes": [
''''        {...}
''''        ],
''''        "tr_family_codes": [
''''        {...}
''''        ],
''''        "categories": [
''''        {...}
''''        ],
''''        "gifl_v3_family_codes": [
''''        {...}
''''        ]
''''    }
''''}
    Dim str As String
    
    'entry
    str = "{" & vbCrLf & _
          "    ""response"": {" & vbCrLf & _
                "        ""td_family_codes"": [" & vbCrLf
                  
    str = str & oCategories.toString(TYPE_FAMCODE_TD)
    
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""tr_family_codes"": [" & vbCrLf
  
    str = str & oCategories.toString(TYPE_FAMCODE_TR)
            
    'seperator
    str = str & "        ]," & vbCrLf & _
          "        ""categories"": [" & vbCrLf
    
    'Load categories
    
    str = str & oCategories.toString(TYPE_CAT)
    
    
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""gifl_v12_family_codes"": [" & vbCrLf
                
    str = str & oCategories.toString(TYPE_FAMCODE_GIFL_V12)
  
    'seperator
    str = str & "        ]," & vbCrLf & _
                "        ""gifl_v3_family_codes"": [" & vbCrLf
    
    str = str & oCategories.toString(TYPE_FAMCODE_GIFL_V3)
    'exit
    str = str & "        ]" & vbCrLf & _
                "    }" & vbCrLf & _
                "}"
    
    prepareCommonTestFile = str
End Function

Sub getCategoryTestOrderNumberTestCall()
    Call getCategoryTestOrderNumberTest
End Sub

Sub getCategoryTestOrderNumberTest(Optional eMethod As EnumRiskMethod, Optional sTestCase As String, Optional sCategory As String)
    If eMethod > 0 And sTestCase <> "" And sCategory <> "" Then
        Debug.Print getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_CAT, sCategory)
    Else
        Debug.Print getCategoryTestOrderNumber(ACS, "", TYPE_CAT, "")
        Debug.Print getCategoryTestOrderNumber(ACS, "test_acs_pos", TYPE_CAT, "LIT")
        Debug.Print getCategoryTestOrderNumber(ACS, "test_acs_neg_full_swap", TYPE_CAT, "GIFL_V3")
        Debug.Print getCategoryTestOrderNumber(CHADS, "", TYPE_CAT, "")
        Debug.Print getCategoryTestOrderNumber(CHADS, "test_acs_pos", TYPE_CAT, "LIT")
        Debug.Print getCategoryTestOrderNumber(CHADS, "test_acs_neg_full_swap", TYPE_CAT, "GIFL_V3")
        Debug.Print getCategoryTestOrderNumber(WD, "", TYPE_CAT, "")
        Debug.Print getCategoryTestOrderNumber(WD, "test_acs_pos", TYPE_CAT, "LIT")
        Debug.Print getCategoryTestOrderNumber(WD, "test_acs_neg_full_swap", TYPE_CAT, "GIFL_V3")
    End If
End Sub
Function getCategoryTestOrderNumber(eMethod As EnumRiskMethod, sTestCase As String, eType As EnumObjType, sCode As String) As String

    Dim sWSName As String
    Dim iTestCol As Integer
    Dim iCatRow As Integer
    Dim ws As Worksheet
    
    If eMethod = ACS Then
        sWSName = "ACS_Data"
    ElseIf eMethod = CHADS Then
        sWSName = "CHADS_Data"
    ElseIf eMethod = WD Then
        sWSName = "WD_Data"
    End If
    
    On Error Resume Next
    Set ws = Worksheets(sWSName)
    On Error GoTo 0
    If ws Is Nothing Then
        Debug.Print "Data sheet [" & sWSName & "] is missing for supplied risk method."
        Exit Function
    End If
    
    iTestCol = getTestCaseColumnIndex(eMethod, sTestCase)
    If iTestCol = 0 Then
        Debug.Print "Test case [" & sTestCase & "] not found"
        Exit Function
    End If
    
    If eType = TYPE_CAT Then
        iCatRow = getCategoryRowIndex(eMethod, sCode)
        If iCatRow = 0 Then
            Debug.Print "Category [" & sCode & "] under Test case [" & sTestCase & "] not found"
            Exit Function
        End If
    Else
        iCatRow = getFamCodeRowIndex(eMethod, sCode)
        If iCatRow = 0 Then
            Debug.Print "Family Code [" & sCode & "] under Test case [" & sTestCase & "] not found"
            Exit Function
        End If
    End If
    
    getCategoryTestOrderNumber = ws.Cells(iCatRow, iTestCol)
End Function

Sub getTestCaseColumnIndexTest()
    Debug.Print getTestCaseColumnIndex(ACS, "dummy")
    Debug.Print getTestCaseColumnIndex(ACS, "test_acs_pos")
    Debug.Print getTestCaseColumnIndex(ACS, "test_acs_neg_full_swap")
    Debug.Print getTestCaseColumnIndex(ACS, "name")
    Debug.Print getTestCaseColumnIndex(ACS, "")
    Debug.Print getTestCaseColumnIndex(CHADS, "dummy")
    Debug.Print getTestCaseColumnIndex(CHADS, "test_acs_pos")
    Debug.Print getTestCaseColumnIndex(CHADS, "test_acs_neg_full_swap")
    Debug.Print getTestCaseColumnIndex(CHADS, "name")
    Debug.Print getTestCaseColumnIndex(CHADS, "")
    Debug.Print getTestCaseColumnIndex(WD, "dummy")
    Debug.Print getTestCaseColumnIndex(WD, "test_acs_pos")
    Debug.Print getTestCaseColumnIndex(WD, "test_acs_neg_full_swap")
    Debug.Print getTestCaseColumnIndex(WD, "name")
    Debug.Print getTestCaseColumnIndex(WD, "")
End Sub
Function getTestCaseColumnIndex(eMethod As EnumRiskMethod, sTestCase As String) As Integer
    Dim sRngName As String
    Dim RngTests As Range
    Dim c As Range
    Dim iCol As Integer: iCol = 0
    
    If eMethod = ACS Then
        sRngName = "Rng_ACS_TestCases"
    ElseIf eMethod = WD Then
        sRngName = "Rng_WD_TestCases"
    ElseIf eMethod = CHADS Then
        sRngName = "Rng_CHADS_TestCases"
    End If
    
    On Error Resume Next
    Set RngTests = Range(sRngName)
    On Error GoTo 0
    If RngTests Is Nothing Then
        Debug.Print "Test Case name range [" & sRngName & "] not defined for requsted method."
        getTestCaseColumnIndex = iCol
        Exit Function
    End If
    
    For Each c In RngTests.Cells
        If c.Column > 2 Then
            If Trim(c.Value) = "" Then
                Exit For
            End If
            
            If LCase(Trim(c.Value)) = sTestCase Then
                iCol = c.Column
                Exit For
            End If
        End If
    Next
    
    getTestCaseColumnIndex = iCol
End Function

Sub getCategoryRowIndexTest()
    Debug.Print getCategoryRowIndex(ACS, "dummy")
    Debug.Print getCategoryRowIndex(ACS, "LCV")
    Debug.Print getCategoryRowIndex(ACS, "GIFL_V3")
    Debug.Print getCategoryRowIndex(ACS, "name")
    Debug.Print getCategoryRowIndex(ACS, "")
    Debug.Print getCategoryRowIndex(CHADS, "dummy")
    Debug.Print getCategoryRowIndex(CHADS, "LCV")
    Debug.Print getCategoryRowIndex(CHADS, "GIFL_V3")
    Debug.Print getCategoryRowIndex(CHADS, "name")
    Debug.Print getCategoryRowIndex(CHADS, "")
    Debug.Print getCategoryRowIndex(WD, "dummy")
    Debug.Print getCategoryRowIndex(WD, "LCV")
    Debug.Print getCategoryRowIndex(WD, "GIFL_V3")
    Debug.Print getCategoryRowIndex(WD, "name")
    Debug.Print getCategoryRowIndex(WD, "")
End Sub
Function getCategoryRowIndex(eMethod As EnumRiskMethod, sCategory As String) As Integer
    Dim sRngName As String
    Dim Rng As Range
    Dim c As Range
    Dim iRow As Integer: iRow = 0
    
    If Trim(sCategory) = "" Then
        Debug.Print "Category cannot be blank"
        getCategoryRowIndex = iRow
        Exit Function
    End If
    
    If eMethod = ACS Then
        sRngName = "Rng_ACS_Categories"
    ElseIf eMethod = WD Then
        sRngName = "Rng_WD_Categories"
    ElseIf eMethod = CHADS Then
        sRngName = "Rng_CHADS_Categories"
    End If
        
    On Error Resume Next
    Set Rng = Range(sRngName)
    On Error GoTo 0
    If Rng Is Nothing Then
        Debug.Print "Category name range [" & sRngName & "] not defined for requsted method."
        getCategoryRowIndex = iRow
        Exit Function
    End If
    
    For Each c In Rng.Cells
        If UCase(Trim(c.Value)) = sCategory Then
            iRow = c.Row
            Exit For
        End If
    Next
    
    getCategoryRowIndex = iRow
End Function

Sub getFamCodeRowIndexTest()
    Debug.Print getFamCodeRowIndex(ACS, "dummy")
    Debug.Print getFamCodeRowIndex(ACS, "MA")
    Debug.Print getFamCodeRowIndex(ACS, "V12")
    Debug.Print getFamCodeRowIndex(ACS, "name")
    Debug.Print getFamCodeRowIndex(ACS, "")
    Debug.Print getFamCodeRowIndex(CHADS, "dummy")
    Debug.Print getFamCodeRowIndex(CHADS, "MA")
    Debug.Print getFamCodeRowIndex(CHADS, "V12")
    Debug.Print getFamCodeRowIndex(CHADS, "name")
    Debug.Print getFamCodeRowIndex(CHADS, "")
    Debug.Print getFamCodeRowIndex(WD, "dummy")
    Debug.Print getFamCodeRowIndex(WD, "MA")
    Debug.Print getFamCodeRowIndex(WD, "V12")
    Debug.Print getFamCodeRowIndex(WD, "name")
    Debug.Print getFamCodeRowIndex(WD, "")
End Sub
Function getFamCodeRowIndex(eMethod As EnumRiskMethod, sFamCode As String) As Integer
    Dim sRngName As String
    Dim Rng As Range
    Dim c As Range
    Dim iRow As Integer: iRow = 0
    
    If Trim(sFamCode) = "" Then
        Debug.Print "Family Code cannot be blank"
        getFamCodeRowIndex = iRow
        Exit Function
    End If
    
    If eMethod = ACS Then
        sRngName = "Rng_ACS_FamCodes"
    ElseIf eMethod = WD Then
        sRngName = "Rng_WD_FamCodes"
    ElseIf eMethod = CHADS Then
        sRngName = "Rng_CHADS_FamCodes"
    End If
        
    On Error Resume Next
    Set Rng = Range(sRngName)
    On Error GoTo 0
    If Rng Is Nothing Then
        Debug.Print "Family Code name range [" & sRngName & "] not defined for requsted method."
        getFamCodeRowIndex = iRow
        Exit Function
    End If
    
    For Each c In Rng.Cells
        If UCase(Trim(c.Value)) = sFamCode Then
            iRow = c.Row
            Exit For
        End If
    Next
    
    getFamCodeRowIndex = iRow
End Function

Public Function pvReadFile(sFile As String)
    Const ForReading = 1
    Dim sPrefix

    With CreateObject("Scripting.FileSystemObject")
        sPrefix = .OpenTextFile(sFile, ForReading, False, False).Read(3)
    End With
    If Left(sPrefix, 3) <> Chr(&HEF) & Chr(&HBB) & Chr(&HBF) Then
        With CreateObject("Scripting.FileSystemObject")
            pvReadFile = .OpenTextFile(sFile, ForReading, False, Left(sPrefix, 2) = Chr(&HFF) & Chr(&HFE)).ReadAll()
        End With
    Else
        With CreateObject("ADODB.Stream")
            .Open
            If Left(sPrefix, 2) = Chr(&HFF) & Chr(&HFE) Then
                .Charset = "Unicode"
            ElseIf Left(sPrefix, 3) = Chr(&HEF) & Chr(&HBB) & Chr(&HBF) Then
                .Charset = "UTF-8"
            Else
                .Charset = "_autodetect"
            End If
            .LoadFromFile sFile
            pvReadFile = .ReadText
            .Close
        End With
    End If
End Function

Public Function pvWriteFile(sFile As String, sText As String, lType As Integer)
    Const adSaveCreateOverWrite = 2

    With CreateObject("ADODB.Stream")
        .Open
        If lType = 2 Then
            .Charset = "Unicode"
        ElseIf lType = 3 Then
            .Charset = "UTF-8"
        Else
            .Charset = "_autodetect"
        End If
        .WriteText sText
        .SaveToFile sFile, adSaveCreateOverWrite
        .Close
    End With
End Function
