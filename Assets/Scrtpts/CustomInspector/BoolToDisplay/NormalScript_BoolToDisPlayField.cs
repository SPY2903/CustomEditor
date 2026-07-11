using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
#endif
using System.Reflection;
public class NormalScript_BoolToDisPlayField : MonoBehaviour
{
    public bool _showData;  // Biến điều khiển việc hiển thị dữ liệu
    [SerializeField] private int _int;
    [SerializeField] private float _float;
    [SerializeField] private Vector3 _vector3;
    [SerializeField] private Color _color;

    // Start is called before the first frame update
    void Start()
    {

    }

    // Update is called once per frame
    void Update()
    {

    }
}

// case 1
//[CustomEditor(typeof(NormalScript_BoolToDisPlayField))]
//public class NormalScript_BoolToDisPlayField_CustomInspector : Editor
//{
//    SerializedProperty _showData;
//    SerializedProperty _int;
//    SerializedProperty _float;
//    SerializedProperty _vector3;
//    SerializedProperty _color;

//    private void OnEnable()
//    {
//        // Lấy các trường SerializedProperty từ đối tượng
//        _showData = serializedObject.FindProperty("_showData");
//        _int = serializedObject.FindProperty("_int");
//        _float = serializedObject.FindProperty("_float");
//        _vector3 = serializedObject.FindProperty("_vector3");
//        _color = serializedObject.FindProperty("_color");
//    }

//    public override void OnInspectorGUI()
//    {
//        // Cập nhật serializedObject
//        serializedObject.Update();

//        // Vẽ trường _showData
//        EditorGUILayout.PropertyField(_showData);

//        // Nếu _showData là true, hiển thị các trường còn lại
//        if (_showData.boolValue)
//        {
//            // Vẽ các trường dữ liệu khi _showData là true
//            EditorGUILayout.PropertyField(_int);
//            EditorGUILayout.PropertyField(_float);
//            EditorGUILayout.PropertyField(_vector3);
//            EditorGUILayout.PropertyField(_color);
//        }

//        // Áp dụng các thay đổi vào serializedObject
//        serializedObject.ApplyModifiedProperties();
//    }
//}

// Case 2
#if UNITY_EDITOR
[CustomEditor(typeof(NormalScript_BoolToDisPlayField))]
public class NormalScript_BoolToDisPlayField_CustomInspector : Editor
{
    private SerializedProperty _showData;

    private void OnEnable()
    {
        _showData = serializedObject.FindProperty("_showData");
    }

    public override void OnInspectorGUI()
    {
        serializedObject.Update();

        // Vẽ trường _showData
        EditorGUILayout.PropertyField(_showData);
        EditorGUILayout.HelpBox("Tick to display field", MessageType.None);

        // Nếu _showData là true, hiển thị các trường còn lại
        if (_showData.boolValue)
        {
            // Duyệt qua tất cả các trường của đối tượng target sử dụng Reflection
            FieldInfo[] fields = target.GetType().GetFields(BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Instance);

            foreach (var field in fields)
            {
                if (field.Name == "_showData") continue;

                // Kiểm tra nếu trường là một SerializedField hoặc public
                if (field.IsPublic || field.GetCustomAttribute<SerializeField>() != null)
                {
                    // Tạo và vẽ SerializedProperty từ trường
                    SerializedProperty property = serializedObject.FindProperty(field.Name);
                    if (property != null)
                    {
                        EditorGUILayout.PropertyField(property);
                    }
                }
            }
        }

        serializedObject.ApplyModifiedProperties();
    }
}
#endif
