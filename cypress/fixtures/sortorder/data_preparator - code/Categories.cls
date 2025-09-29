VERSION 1.0 CLASS
BEGIN
  MultiUse = -1  'True
END
Attribute VB_Name = "Categories"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = False
Attribute VB_Exposed = False
Option Explicit
Private mCol As Collection


Private Sub Class_Initialize()
    Set mCol = New Collection
End Sub
Private Sub Class_Terminate()
    Set mCol = Nothing
End Sub

Public Function fetchRecords(testFileName As String, eMethod As EnumRiskMethod, sTestCase As String) As Integer
    Dim index As Integer
    Dim objNewMember As Category
    Dim JSON As New JSON
    Dim obj As Object
    Dim resp As Object
    Dim cats As Object
    Dim cat As Object

    Set mCol = New Collection
    index = 0
    Set obj = JSON.parse(pvReadFile(testFileName))
    Set resp = obj("response")
    Set cats = resp("categories")
    
    For Each cat In cats
        Set objNewMember = New Category
        If objNewMember.load(cat, TYPE_CAT) Then
            objNewMember.test_order_number = getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_CAT, objNewMember.code)
            AddItem objNewMember
        Else
            index = index + 1
        End If
    Next

    Set cats = resp("td_family_codes")
    For Each cat In cats
        Set objNewMember = New Category
        If objNewMember.load(cat, TYPE_FAMCODE_TD) Then
            objNewMember.test_order_number = getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_FAMCODE_TD, objNewMember.code)
            AddItem objNewMember
        Else
            index = index + 1
        End If
    Next
    
    Set cats = resp("tr_family_codes")
    For Each cat In cats
        Set objNewMember = New Category
        If objNewMember.load(cat, TYPE_FAMCODE_TR) Then
            objNewMember.test_order_number = getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_FAMCODE_TR, objNewMember.code)
            AddItem objNewMember
        Else
            index = index + 1
        End If
    Next
    
    If (eMethod = CHADS Or eMethod = WD) Then
        Set cats = resp("gifl_v12_family_codes")
        For Each cat In cats
            Set objNewMember = New Category
            If objNewMember.load(cat, TYPE_FAMCODE_GIFL_V12) Then
            objNewMember.test_order_number = getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_FAMCODE_GIFL_V12, objNewMember.code)
                AddItem objNewMember
            Else
                index = index + 1
            End If
        Next
    End If
    
    Set cats = resp("gifl_v3_family_codes")
    For Each cat In cats
        Set objNewMember = New Category
        If objNewMember.load(cat, TYPE_FAMCODE_GIFL_V3) Then
            objNewMember.test_order_number = getCategoryTestOrderNumber(eMethod, sTestCase, TYPE_FAMCODE_GIFL_V3, objNewMember.code)
            AddItem objNewMember
        Else
            index = index + 1
        End If
    Next
    
    fetchRecords = index
End Function

Public Function toString(eObjType As EnumObjType) As String
    Dim JSON As New JSON
    Dim oMember As Category
    Dim str As String
    'Dim iLastIndex As Integer:     iLastIndex = mCol.Count
    'Dim index As Integer:     index = 1

    For Each oMember In mCol
        If oMember.ObjType = eObjType Then
            str = str & oMember.toString
            'If iLastIndex <> index Then
                str = str & "," & vbCrLf
            'Else
            '    str = str & vbCrLf
            'End If
            'index = index + 1
        End If
    Next
    
    str = Mid(str, 1, Len(str) - Len("," & vbCrLf)) & vbCrLf
    
    toString = str
End Function

''''
''''Public Function GetIdByName(Name As Variant) As Integer
''''    Dim iCol As Category
''''    GetIdByName = 0
''''    For Each iCol In mCol
''''        If iCol.Name = Name Then
''''            GetIdByName = iCol.Id
''''            Exit Function
''''        End If
''''    Next
''''End Function
''''
''''Public Function InsertToDatabase(sCustomerName As String) As Integer
'''''On Error GoTo mySqlError
''''    Dim SQL As String
''''
''''    InsertToDatabase = 0
''''
''''    SQL = "INSERT INTO `categories`" & _
''''          "(`name`)" & _
''''          "VALUES ('" & sCustomerName & "');"
''''
''''    g_conDatabase.BeginTrans
''''    g_conDatabase.Execute (SQL)
''''    g_conDatabase.CommitTrans
''''
''''    If g_conDatabase.RowsAffected = 1 Then
''''        MsgBox "Record added successfully."
''''
''''        Set mCol = Nothing
''''        Set mCol = New Collection
''''        Call fetchRecords
''''
''''        InsertToDatabase = mCol.Item(mCol.Count).Id
''''
''''    End If
''''
''''    Exit Function
''''mySqlError:
''''    Dim er As rdoError
''''    Dim sFinal As Variant
''''    For Each er In rdoErrors
''''        sFinal = sFinal & vbCrLf & er.Number & "-" & er.Description
''''    Next
''''    MsgBox "There was an error while adding this value. Please fix and retry." & vbCrLf & sFinal
''''End Function


Public Function Add(sName As String, sCode As String, sPickListId As String, sTestOrderNumber As String, Optional sKey As String) As Record
    'create a new object
    Dim objNewMember As Category
    Set objNewMember = New Category

    With objNewMember
        .Name = sName
        .code = sCode
        .picklist_id = sPickListId
        .test_order_number = sTestOrderNumber
    End With

    If Len(sKey) = 0 Then
        mCol.Add objNewMember
    Else
        mCol.Add objNewMember, sKey
    End If

    'return the object created
    Set Add = objNewMember
    Set objNewMember = Nothing
End Function

Public Function AddItem(objNewMember As Category, Optional sKey As String) As Category
    
    If Len(sKey) = 0 Then
        mCol.Add objNewMember
    Else
        mCol.Add objNewMember, sKey
    End If
    'return the object created
    Set AddItem = objNewMember
    Set objNewMember = Nothing
End Function

Public Property Get Item(vntIndexKey As Variant) As Category
    'used when referencing an element in the collection
    'vntIndexKey contains either the Index or Key to the collection,
    'this is why it is declared as a Variant
    'Syntax: Set foo = x.Item(xyz) or Set foo = x.Item(5)
  Set Item = mCol(vntIndexKey)
End Property

Public Property Get Count() As Long
    'used when retrieving the number of elements in the
    'collection. Syntax: Debug.Print x.Count
    Count = mCol.Count
End Property

Public Sub Remove(vntIndexKey As Variant)
    'used when removing an element from the collection
    'vntIndexKey contains either the Index or Key, which is why
    'it is declared as a Variant
    'Syntax: x.Remove(xyz)
    mCol.Remove vntIndexKey
End Sub

Public Property Get NewEnum() As IUnknown
    'this property allows you to enumerate
    'this collection with the For...Each syntax
    Set NewEnum = mCol.[_NewEnum]
End Property

