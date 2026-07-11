//using UnityEditor;
//using UnityEngine;
//using UnityEngine.UIElements;

//public class FirstCustomEditor : EditorWindow
//{
//    [SerializeField]
//    private VisualTreeAsset m_VisualTreeAsset = default;

//    [MenuItem("Window/UI Toolkit/FirstCustomEditor")]
//    public static void ShowExample()
//    {
//        FirstCustomEditor wnd = GetWindow<FirstCustomEditor>();
//        wnd.titleContent = new GUIContent("FirstCustomEditor");
//    }

//    public void CreateGUI()
//    {
//        // Each editor window contains a root VisualElement object
//        VisualElement root = rootVisualElement;

//        // VisualElements objects can contain other VisualElement following a tree hierarchy.
//        VisualElement label = new Label("Hello World! From C#");
//        root.Add(label);

//        // Instantiate UXML
//        VisualElement labelFromUXML = m_VisualTreeAsset.Instantiate();
//        root.Add(labelFromUXML);
//    }
//}
