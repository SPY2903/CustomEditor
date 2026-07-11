using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System.Linq;
public class GenerateCenterRoad : MonoBehaviour
{
    [SerializeField] private MeshFilter _mesh;
    [SerializeField] private Mesh _meshRender;
    [SerializeField] private GameObject pointPrefab;
    public float pointSpacing = 2f;
    public MeshRenderer trackRenderer;
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }
    public void Generate()
    {
        Mesh mesh = _mesh.sharedMesh;
        Vector3[] vertices = mesh.vertices;

        // Chuyển các vertices về tọa độ thế giới
        List<Vector3> worldVertices = new List<Vector3>();

        GameObject parent = new GameObject("PathPoint");
        parent.transform.position = Vector3.zero;
        int index = 0;
        foreach (var vertex in vertices)
        {
            worldVertices.Add(_mesh.transform.TransformPoint(vertex));
        }
        worldVertices = worldVertices.OrderByDescending(x => x.x).ToList();
        foreach (var w in worldVertices)
        {
            GameObject point = new GameObject("Point " + index);
            point.transform.position = w;
            point.transform.SetParent(parent.transform);
            point.transform.localScale = Vector3.one * 100;
            point.AddComponent<MeshFilter>().mesh = _meshRender;
            point.AddComponent<MeshRenderer>();
            Debug.Log("Point " + index + " ~ " + w);
            index++;
        }
        //vertices = vertices.OrderByDescending(v => v.z).ToArray();
        //foreach (var vertex in vertices)
        //{
        //    GameObject point = new GameObject("Point " + index);
        //    point.transform.position = _mesh.transform.TransformPoint(vertex);
        //    point.transform.SetParent(parent.transform);
        //    point.transform.localScale = Vector3.one * 100;
        //    point.AddComponent<MeshFilter>().mesh = _meshRender;
        //    point.AddComponent<MeshRenderer>();
        //    Debug.Log("Point " + index + " ~ " + _mesh.transform.TransformPoint(vertex));
        //    index++;
        //}

        //// Nhóm các đỉnh dựa trên trục chính (ví dụ: Z)
        //Dictionary<float, List<Vector3>> groupedVertices = new Dictionary<float, List<Vector3>>();
        //foreach (var vertex in worldVertices)
        //{
        //    float z = Mathf.Round(vertex.z * 100f) / 100f; // Làm tròn để nhóm các đỉnh gần nhau
        //    if (!groupedVertices.ContainsKey(z))
        //        groupedVertices[z] = new List<Vector3>();
        //    groupedVertices[z].Add(vertex);
        //}
        //// Tìm các trung điểm giữa biên trái và phải tại mỗi trục Z
        //List<Vector3> midPoints = new List<Vector3>();
        //int index = 0;
        //foreach (var pair in groupedVertices)
        //{
        //    List<Vector3> points = pair.Value;
        //    points.Sort((a, b) => a.x.CompareTo(b.x)); // Sắp xếp theo trục X

        //    Vector3 leftMost = points[0]; // Điểm trái nhất
        //    Vector3 rightMost = points[points.Count - 1]; // Điểm phải nhất

        //    Vector3 midPoint = (leftMost + rightMost) / 2; // Trung điểm
        //    midPoints.Add(midPoint);
        //    GameObject cemterPoint = new GameObject("Point " + index);
        //    cemterPoint.transform.position = midPoint;
        //    cemterPoint.transform.SetParent(parent.transform);
        //    index++;
        //}
    }
    public void GenerateTest()
    {
        // Lấy biên dạng của đường đua
        Bounds trackBounds = trackRenderer.bounds;

        // Giả sử bạn cần điểm giữa tại một vị trí nhất định trên trục z
        float zPosition = transform.position.z;

        // Xác định mép trái và phải dọc theo chiều x
        Vector3 leftEdge = new Vector3(trackBounds.min.x, transform.position.y, zPosition);
        Vector3 rightEdge = new Vector3(trackBounds.max.x, transform.position.y, zPosition);

        // Tính trung điểm giữa hai mép
        Vector3 centerPoint = (leftEdge + rightEdge) / 2;

        // Tạo ra một điểm tại vị trí này (debug hoặc spawn object)
        Debug.DrawLine(leftEdge, rightEdge, Color.red, 5f); // Vẽ đường thẳng giữa mép trái và phải
        Debug.DrawRay(centerPoint, Vector3.up * 2, Color.green, 5f); // Hiển thị trung điểm

        // Nếu muốn sinh một đối tượng tại điểm này
        GameObject centerObject = GameObject.CreatePrimitive(PrimitiveType.Sphere);
        centerObject.transform.position = centerPoint;
        centerObject.transform.localScale = Vector3.one * 0.5f;
    }
    public void FindAdjacentTriangles()
    {
        Mesh mesh = _mesh.sharedMesh;
        Vector3[] vertices = mesh.vertices;
        int[] triangles = mesh.triangles;

        // Bước 1: Xây dựng từ điển các cạnh
        Dictionary<(int, int), List<int>> edgeToTriangles = new Dictionary<(int, int), List<int>>();

        for (int i = 0; i < triangles.Length; i += 3)
        {
            int[] tri = { triangles[i], triangles[i + 1], triangles[i + 2] };
            Debug.Log("triangle : " + i + " ~ " + triangles[i]);
            // Lưu các cạnh, mỗi cạnh được chuẩn hóa (sắp xếp tăng dần)
            for (int j = 0; j < 3; j++)
            {
                int v1 = tri[j];
                int v2 = tri[(j + 1) % 3];

                // Chuẩn hóa cạnh
                var edge = (Mathf.Min(v1, v2), Mathf.Max(v1, v2));

                if (!edgeToTriangles.ContainsKey(edge))
                {
                    edgeToTriangles[edge] = new List<int>();
                }
                edgeToTriangles[edge].Add(i / 3); // Thêm chỉ số tam giác
            }
        }

        // Bước 2: Xây dựng đồ thị tam giác
        Dictionary<int, List<int>> graph = new Dictionary<int, List<int>>();

        foreach (var edge in edgeToTriangles)
        {
            List<int> connectedTriangles = edge.Value;

            // Chỉ xử lý các cạnh nằm ngang (song song trục Z)
            Vector3 v1 = vertices[edge.Key.Item1];
            Vector3 v2 = vertices[edge.Key.Item2];

            if (Mathf.Approximately(v1.z, v2.z))
            {
                // Kết nối các tam giác qua cạnh này
                foreach (int tri1 in connectedTriangles)
                {
                    foreach (int tri2 in connectedTriangles)
                    {
                        if (tri1 != tri2)
                        {
                            if (!graph.ContainsKey(tri1)) graph[tri1] = new List<int>();
                            if (!graph[tri1].Contains(tri2)) graph[tri1].Add(tri2);
                        }
                    }
                }
            }
        }

        // Bước 3: Tìm các cụm tam giác bằng DFS
        List<List<int>> clusters = FindClusters(graph);

        // In ra kết quả
        //for (int i = 0; i < clusters.Count; i++)
        //{
        //    Debug.Log($"Cụm {i + 1}: {string.Join(", ", clusters[i])}");
        //}
    }

    // Hàm tìm các cụm tam giác bằng DFS
    private List<List<int>> FindClusters(Dictionary<int, List<int>> graph)
    {
        List<List<int>> clusters = new List<List<int>>();
        HashSet<int> visited = new HashSet<int>();

        foreach (int triangle in graph.Keys)
        {
            if (!visited.Contains(triangle))
            {
                // Tìm cụm tam giác bắt đầu từ tam giác này
                List<int> cluster = new List<int>();
                Stack<int> stack = new Stack<int>();
                stack.Push(triangle);

                while (stack.Count > 0)
                {
                    int current = stack.Pop();
                    if (!visited.Contains(current))
                    {
                        visited.Add(current);
                        cluster.Add(current);

                        if (graph.ContainsKey(current))
                        {
                            foreach (int neighbor in graph[current])
                            {
                                if (!visited.Contains(neighbor))
                                {
                                    stack.Push(neighbor);
                                }
                            }
                        }
                    }
                }

                clusters.Add(cluster);
            }
        }

        return clusters;
    }

    public void GeneratePointsOnTrack()
    {
        if (_mesh == null || pointPrefab == null)
        {
            Debug.LogError("Vui lòng gán MeshFilter và Prefab vào script.");
            return;
        }

        Mesh trackMesh = _mesh.sharedMesh;
        Vector3[] vertices = trackMesh.vertices;
        int[] triangles = trackMesh.triangles;

        List<Vector3> leftEdgePoints = new List<Vector3>();
        List<Vector3> rightEdgePoints = new List<Vector3>();
        List<Vector3> centerLinePoints = new List<Vector3>();

        // Duyệt qua các tam giác của mesh
        for (int i = 0; i < triangles.Length; i += 3)
        {
            // Lấy 3 đỉnh của tam giác
            Vector3 v1 = _mesh.transform.TransformPoint(vertices[triangles[i]]);
            Vector3 v2 = _mesh.transform.TransformPoint(vertices[triangles[i + 1]]);
            Vector3 v3 = _mesh.transform.TransformPoint(vertices[triangles[i + 2]]);

            // Xác định mép trái/phải dựa vào vị trí x của các đỉnh
            List<Vector3> sortedVertices = new List<Vector3> { v1, v2, v3 };
            sortedVertices.Sort((a, b) => a.x.CompareTo(b.x)); // Sắp xếp theo trục X

            leftEdgePoints.Add(sortedVertices[0]); // Đỉnh có x nhỏ nhất
            rightEdgePoints.Add(sortedVertices[2]); // Đỉnh có x lớn nhất
        }

        // Loại bỏ các điểm trùng lặp
        leftEdgePoints = RemoveDuplicatePoints(leftEdgePoints);
        rightEdgePoints = RemoveDuplicatePoints(rightEdgePoints);

        // Sắp xếp các điểm mép theo trục Z (độ dài đường đua)
        leftEdgePoints.Sort((a, b) => a.z.CompareTo(b.z));
        rightEdgePoints.Sort((a, b) => a.z.CompareTo(b.z));

        // Tính đường giữa
        int pointCount = Mathf.Min(leftEdgePoints.Count, rightEdgePoints.Count);
        for (int i = 0; i < pointCount; i++)
        {
            Vector3 middlePoint = (leftEdgePoints[i] + rightEdgePoints[i]) / 2;
            centerLinePoints.Add(middlePoint);
        }

        // Tạo các điểm cách đều trên đường giữa
        SpawnPointsAlongCenterline(centerLinePoints);
    }

    private void SpawnPointsAlongCenterline(List<Vector3> centerLinePoints)
    {
        float accumulatedDistance = 0f;
        Vector3 previousPoint = centerLinePoints[0];

        Instantiate(pointPrefab, previousPoint, Quaternion.identity); // Điểm đầu tiên

        for (int i = 1; i < centerLinePoints.Count; i++)
        {
            Vector3 currentPoint = centerLinePoints[i];
            float segmentDistance = Vector3.Distance(previousPoint, currentPoint);

            accumulatedDistance += segmentDistance;

            if (accumulatedDistance >= pointSpacing)
            {
                Instantiate(pointPrefab, currentPoint, Quaternion.identity);
                accumulatedDistance = 0f;
            }

            previousPoint = currentPoint;
        }
    }

    private List<Vector3> RemoveDuplicatePoints(List<Vector3> points)
    {
        HashSet<Vector3> uniquePoints = new HashSet<Vector3>();
        foreach (Vector3 point in points)
        {
            if (!uniquePoints.Contains(point))
            {
                uniquePoints.Add(point);
            }
        }
        return new List<Vector3>(uniquePoints);
    }

    public void SpawnObjectsOnTrack()
    {
        Mesh trackMesh = _mesh.sharedMesh; // Lấy Mesh của đường đua
        Vector3[] vertices = trackMesh.vertices; // Các đỉnh (vertices) của Mesh
        int[] triangles = trackMesh.triangles; // Các tam giác tạo thành Mesh

        // Tạo danh sách các điểm trung tâm
        Vector3[] midPoints = GetTrackMidPoints(vertices, triangles);

        // Spawn các object tại các điểm trung tâm
        for (int i = 0; i < 3000; i++)
        {
            float t = (float)i / (3000 - 1); // Tỉ lệ (0 -> 1)
            int midIndex = Mathf.RoundToInt(t * (midPoints.Length - 1)); // Lấy index tương ứng
            Vector3 spawnPosition = midPoints[midIndex];

            Instantiate(pointPrefab, spawnPosition, Quaternion.identity);
        }
    }

    Vector3[] GetTrackMidPoints(Vector3[] vertices, int[] triangles)
    {
        // Tìm danh sách các điểm trung tâm chạy dọc đường đua
        // (Chỉ mang tính minh họa, cần tùy chỉnh cho đường đua cụ thể)
        // Bạn cần lọc các đỉnh bên trái và bên phải để tính điểm giữa chính xác

        Vector3[] midPoints = new Vector3[vertices.Length / 2];

        for (int i = 0; i < midPoints.Length; i++)
        {
            // Tìm các đỉnh bên trái và bên phải tại một vị trí (giả định là đã sắp xếp)
            Vector3 leftPoint = vertices[i * 2]; // Điểm bên trái
            Vector3 rightPoint = vertices[i * 2 + 1]; // Điểm bên phải

            // Tính trung điểm
            midPoints[i] = (leftPoint + rightPoint) / 2;
        }

        return midPoints;
    }
}
