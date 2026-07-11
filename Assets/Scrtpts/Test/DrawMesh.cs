using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class DrawMesh : MonoBehaviour
{
    [SerializeField] private MeshFilter _mesh;
    private void OnDrawGizmos()
    {
        if (_mesh == null) return;

        Mesh mesh = _mesh.sharedMesh;
        // Lấy danh sách các đỉnh (vertices) và các tam giác (triangles) từ Mesh
        Vector3[] vertices = mesh.vertices;
        int[] triangles = mesh.triangles;

        // Thiết lập màu của Gizmos
        Gizmos.color = Color.green;

        // Duyệt qua các tam giác trong Mesh
        for (int i = 0; i < triangles.Length; i += 3)
        {
            // Lấy các đỉnh của tam giác
            Vector3 v0 = transform.TransformPoint(vertices[triangles[i]]);
            Vector3 v1 = transform.TransformPoint(vertices[triangles[i + 1]]);
            Vector3 v2 = transform.TransformPoint(vertices[triangles[i + 2]]);

            // Vẽ các cạnh của tam giác
            Gizmos.DrawLine(v0, v1);
            Gizmos.DrawLine(v1, v2);
            Gizmos.DrawLine(v2, v0);
        }
    }
}
