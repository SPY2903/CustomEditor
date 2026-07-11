using System.Collections;
using System.Collections.Generic;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
#endif
public class Test_InspectorDefault : MonoBehaviour
{
    [SerializeField] private bool _bool;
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
#if UNITY_EDITOR
public class InspectorDefault_DrawDefaultInspector : Editor
{
    public override void OnInspectorGUI()
    {
        DrawDefaultInspector();
    }
}
#endif
