using System;
using System.Collections.Generic;
#if UNITY_EDITOR
using UnityEditor;
#endif
using UnityEngine;
#if UNITY_EDITOR
[System.Serializable]
public class SerializableDictionary<TKey, TValue> : ISerializationCallbackReceiver
{
    [SerializeField]
    private List<TKey> keys = new List<TKey>();
    [SerializeField]
    private List<TValue> values = new List<TValue>();

    private Dictionary<TKey, TValue> dictionary = new Dictionary<TKey, TValue>();

    public void OnBeforeSerialize()
    {
        keys.Clear();
        values.Clear();

        foreach (var pair in dictionary)
        {
            keys.Add(pair.Key);
            values.Add(pair.Value);
        }
    }
    public void OnAfterDeserialize()
    {
        dictionary.Clear();

        for (int i = 0; i < Math.Min(keys.Count, values.Count); i++)
        {
            dictionary.Add(keys[i], values[i]);
        }
    }
    public Dictionary<TKey, TValue> GetDictionary()
    {
        return dictionary;
    }
    public void Add(TKey key, TValue value)
    {
        dictionary.Add(key, value);
    }
}

[CustomPropertyDrawer(typeof(SerializableDictionary<,>))]
public class SerializableDictionaryDrawer : PropertyDrawer
{
    public override void OnGUI(Rect position, SerializedProperty property, GUIContent label)
    {
        EditorGUI.BeginProperty(position, label, property);

        // Lấy thông tin về các trường keys và values
        SerializedProperty keysProperty = property.FindPropertyRelative("keys");
        SerializedProperty valuesProperty = property.FindPropertyRelative("values");

        // Tính toán vị trí căn giữa cho nhãn
        float labelWidth = GUI.skin.label.CalcSize(label).x;  // Độ rộng nhãn
        float availableWidth = position.width;  // Chiều rộng của rect
        float labelX = position.x + (availableWidth - labelWidth) / 2;  // Vị trí căn giữa nhãn

        // Vẽ nhãn căn giữa
        Rect labelRect = new Rect(labelX, position.y, labelWidth, EditorGUIUtility.singleLineHeight);
        EditorGUI.LabelField(labelRect, label);

        // Di chuyển xuống dòng sau nhãn
        position.y += EditorGUIUtility.singleLineHeight + EditorGUIUtility.standardVerticalSpacing;

        // Vẽ các cặp key-value
        for (int i = 0; i < Mathf.Min(keysProperty.arraySize, valuesProperty.arraySize); i++)
        {
            Rect rowRect = new Rect(position.x, position.y, position.width, EditorGUIUtility.singleLineHeight);
            float columnWidth = rowRect.width / 2;

            // Vẽ trường key
            Rect keyRect = new Rect(rowRect.x, rowRect.y, columnWidth, rowRect.height);
            EditorGUI.PropertyField(keyRect, keysProperty.GetArrayElementAtIndex(i), GUIContent.none);

            // Vẽ trường value
            Rect valueRect = new Rect(rowRect.x + columnWidth, rowRect.y, columnWidth, rowRect.height);
            EditorGUI.PropertyField(valueRect, valuesProperty.GetArrayElementAtIndex(i), GUIContent.none);

            // Di chuyển xuống dòng tiếp theo
            position.y += EditorGUIUtility.singleLineHeight + EditorGUIUtility.standardVerticalSpacing;
        }

        // Thêm nút để thêm cặp key-value
        position.y += EditorGUIUtility.singleLineHeight + EditorGUIUtility.standardVerticalSpacing;
        if (GUI.Button(new Rect(position.x, position.y, position.width / 2, EditorGUIUtility.singleLineHeight), "Add Entry"))
        {
            keysProperty.arraySize++;
            valuesProperty.arraySize++;
        }

        EditorGUI.EndProperty();
    }
}
#endif

