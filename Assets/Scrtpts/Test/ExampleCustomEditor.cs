//using System.Collections;
//using System.Collections.Generic;
//using UnityEngine;
//using UnityEditor;

//public class ExampleCustomEditor : EditorWindow
//{
//    string str = "Hello world!";
//    Color color;
//    [MenuItem("Tool/ExampleCustomEditor")]
//    public static void ShowWindown()
//    {
//        GetWindow<ExampleCustomEditor>("Example");
//    }
//    private void OnGUI()
//    {
//        GUILayout.Label("This is a label", EditorStyles.boldLabel);
//        str =  EditorGUILayout.TextField("Name", str);
//        color = EditorGUILayout.ColorField("Color", color);

//        if(GUILayout.Button("Click me!"))
//        {
//            Debug.Log(str);
//            Colorize();
//        }
//    }
//    void Colorize()
//    {
//        foreach (GameObject obj in Selection.gameObjects)
//        {
//            Renderer renderer = obj.GetComponent<Renderer>();
//            if (renderer)
//            {
//                renderer.material.color = color;
//            }
//            else
//            {
//                Debug.LogError("Object " + obj.name + "ha no render");
//            }
//        }
//    }
//}
