using UnityEngine;

public class CycloidMover : MonoBehaviour
{
    public Transform startPoint; // Điểm bắt đầu
    public Transform endPoint;   // Điểm kết thúc
    public float radius = 1f;    // Bán kính của vòng tròn
    public float duration = 5f;  // Thời gian di chuyển
    private float elapsedTime = 0f;

    private Vector3 startPosition;
    private Vector3 endPosition;
    private float distance;

    void Start()
    {
        startPosition = startPoint.position;
        endPosition = endPoint.position;
        distance = Vector3.Distance(startPosition, endPosition);
    }

    void Update()
    {
        elapsedTime += Time.deltaTime;
        float t = elapsedTime / duration;

        if (t > 1f)
        {
            t = 1f; // Dừng lại ở điểm cuối
        }

        // Tính toán vị trí cycloid
        Vector3 position = GetCycloidPosition(t);
        transform.position = position;
    }

    Vector3 GetCycloidPosition(float t)
    {
        // Cycloid cơ bản
        float angle = Mathf.Lerp(0, 2 * Mathf.PI, t); // Góc quay từ 0 đến 2π
        float x = radius * (angle - Mathf.Sin(angle));
        float y = radius * (1 - Mathf.Cos(angle));

        // Điều chỉnh tỷ lệ giữa điểm bắt đầu và kết thúc
        Vector3 direction = (endPosition - startPosition).normalized;
        float scale = distance / (2 * Mathf.PI * radius); // Tỷ lệ để phù hợp khoảng cách
        Vector3 offset = startPosition;

        // Tính vị trí cuối cùng
        return offset + direction * x * scale + Vector3.up * y;
    }

    void OnDrawGizmos()
    {
        if (startPoint == null || endPoint == null)
            return;

        // Lấy các giá trị cần thiết
        Vector3 startPosition = startPoint.position;
        Vector3 endPosition = endPoint.position;
        float distance = Vector3.Distance(startPosition, endPosition);
        Vector3 direction = (endPosition - startPosition).normalized;
        float scale = distance / (2 * Mathf.PI * radius);

        // Vẽ đường cong cycloid
        Gizmos.color = Color.cyan;

        int segments = 100; // Số điểm để tạo đường mượt
        Vector3 previousPoint = startPosition;

        for (int i = 1; i <= segments; i++)
        {
            float t = (float)i / segments; // Nội suy giá trị t
            float angle = Mathf.Lerp(0, 2 * Mathf.PI, t);
            float x = radius * (angle - Mathf.Sin(angle));
            float y = radius * (1 - Mathf.Cos(angle));

            Vector3 currentPoint = startPosition + direction * x * scale + Vector3.up * y;
            Gizmos.DrawLine(previousPoint, currentPoint);
            previousPoint = currentPoint;
        }
    }
}
