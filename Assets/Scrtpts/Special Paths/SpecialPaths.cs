using System.Collections;
using System.Collections.Generic;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
public class SpecialPaths 
{
    [MenuItem("Assets/Create/Debug Log")]
    private static void Log()
    {
        Debug.Log("Special paths");
    }

    [MenuItem("GameObject/Log Name", false, 10)]  // Sử dụng "GameObject" thay vì "CONTEXT/GameObject"
    private static void LogGameObjectName()
    {
        GameObject selectedObject = Selection.activeGameObject;

        if (selectedObject != null)
        {
            Debug.Log("GameObject Name: " + selectedObject.name);
        }
        else
        {
            Debug.LogWarning("No GameObject selected!");
        }
    }

    // Validation
    [MenuItem("Assets/ProcessTexture", true)]
    private static bool NewMenuOptionValidation()
    {
        // This returns true when the selected object is a Texture2D (the menu item will be disabled otherwise).
        return Selection.activeObject.GetType() == typeof(Texture2D);
    }

    [MenuItem("NewMenu/Option1", false, 1)]
    private static void NewMenuOption()
    {
    }

    [MenuItem("NewMenu/Option2", false, 2)]
    private static void NewMenuOption2()
    {
    }

    [MenuItem("NewMenu/Option3", false, 3)]
    private static void NewMenuOption3()
    {
    }

    [MenuItem("NewMenu/Option4", false, 51)]
    private static void NewMenuOption4()
    {
    }

    [MenuItem("NewMenu/Option5", false, 52)]
    private static void NewMenuOption5()
    {
    }
}
#endif
