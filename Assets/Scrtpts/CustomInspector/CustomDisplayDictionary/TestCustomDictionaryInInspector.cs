using System.Collections;
using System.Collections.Generic;
using UnityEngine;
#if UNITY_EDITOR
public class TestCustomDictionaryInInspector : MonoBehaviour
{
    public SerializableDictionary<string, int> mySerializableDictionary;

    private void Start()
    {
        // Thêm dữ liệu mẫu vào dictionary nếu cần
        mySerializableDictionary.Add("One", 1);
        mySerializableDictionary.Add("Two", 2);
    }

    // Update is called once per frame
    void Update()
    {

    }
}
public enum Upper
{
    A,
    B,
    C
}
public enum Lower
{
    a,
    b,
    c
}
#endif
