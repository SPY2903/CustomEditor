using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEditor;
#if UNITY_EDITOR
[CustomEditor(typeof(GenerateCenterRoad))]
public class CustomEditorGenerateCenterRoad : Editor
{
    public override void OnInspectorGUI()
    {
        DrawDefaultInspector();

        GenerateCenterRoad myScript = (GenerateCenterRoad)target;

        if (GUILayout.Button("Generate"))
        {
            myScript.Generate();
        }
    }
}
#endif
