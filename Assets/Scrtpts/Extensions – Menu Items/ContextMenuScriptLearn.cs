using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEditor;
public class ContextMenuScriptLearn : MonoBehaviour
{
    [ContextMenuItem("Name Default", "SetDefaultName")]
    public string _textSomeThing;
    
    [ContextMenu("Reset Data")]
    private void ResetData()
    {
        _textSomeThing = "";
    }

    private void SetDefaultName()
    {
        _textSomeThing = "Default";
    }
}
