VERSION 1.0 CLASS
BEGIN
  MultiUse = -1  'True
END
Attribute VB_Name = "Category"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = False
Attribute VB_Exposed = False
Option Explicit
Private pvtName As String
Private pvtPicklistId As String
Private pvtCode As String
Private pvtTestOrderNumber As String

Private pvtObjType As EnumObjType


Public Property Get Name() As String
    Name = pvtName
End Property

Public Property Let Name(ByVal vNewValue As String)
    pvtName = vNewValue
End Property

Public Property Get picklist_id() As String
    picklist_id = pvtPicklistId
End Property

Public Property Let picklist_id(ByVal vNewValue As String)
    pvtPicklistId = vNewValue
End Property

Public Property Get code() As String
    code = pvtCode
End Property

Public Property Let code(ByVal vNewValue As String)
    pvtCode = vNewValue
End Property

Public Property Get test_order_number() As String
    test_order_number = pvtTestOrderNumber
End Property

Public Property Let test_order_number(ByVal vNewValue As String)
    pvtTestOrderNumber = vNewValue
End Property

Public Property Get ObjType() As EnumObjType
    ObjType = pvtObjType
End Property

Public Property Let ObjType(ByVal eType As EnumObjType)
    pvtObjType = eType
End Property




Public Static Function KeyName()
    KeyName = "name"
End Function

Public Static Function KeyPickListId()
    KeyPickListId = "picklist_id"
End Function

Public Static Function KeyCode()
    KeyCode = "code"
End Function

Public Static Function KeyTestOrderNumber()
    KeyTestOrderNumber = "test_order_number"
End Function

' Load a json object
Public Function load(obj As Object, eType As EnumObjType) As Boolean
    On Error GoTo 0
    pvtObjType = eType
    'On Error Resume Next
        If eType = TYPE_CAT Then
            pvtName = obj(KeyName)
            pvtPicklistId = obj(KeyPickListId)
        End If
        pvtCode = obj(KeyCode)
        pvtTestOrderNumber = obj(KeyTestOrderNumber)
    On Error GoTo 0
    load = (Err.Number = 0)
End Function

Public Function toString() As String
''''            {
''''                "picklist_id": 113,
''''                "name": "Guaranteed Accounts",
''''                "code": "GIA",
''''                "test_order_number": 30
''''            },
    Const pre As String = "            "
    Const preData As String = "                "
    Dim str As String
    str = pre & "{" & vbCrLf
    
    If pvtObjType = TYPE_CAT Then
        str = str & preData & """" & KeyPickListId & """: " & pvtPicklistId & "," & vbCrLf
        str = str & preData & """" & KeyName & """: """ & pvtName & """," & vbCrLf
    End If
    
    str = str & preData & """" & KeyCode & """: """ & pvtCode & """," & vbCrLf
    str = str & preData & """" & KeyTestOrderNumber & """: " & pvtTestOrderNumber & "" & vbCrLf
    str = str & pre & "}"
    toString = str
End Function




























