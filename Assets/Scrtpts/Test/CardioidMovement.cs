using UnityEngine;

public class CardioidMovement : MonoBehaviour
{
    public Transform target; // Điểm tâm của cardioid
    public float a = 2f; // Bán kính cơ sở của cardioid
    public float speed = 1f; // Tốc độ di chuyển

    private float angle = 0f; // Góc hiện tại trong tọa độ cực
    public int segments = 100; // Số lượng đoạn để vẽ đường cardioid

    void Update()
    {
        if (target == null) return;

        // Tăng góc theo thời gian để di chuyển đối tượng
        angle += speed * Time.deltaTime;

        // Tính toán tọa độ cực của cardioid
        float r = a * (1 + Mathf.Cos(angle)); // Phương trình cardioid
        float x = r * Mathf.Cos(angle);
        float y = r * Mathf.Sin(angle);

        // Đặt vị trí cho đối tượng dựa trên tọa độ
        transform.position = new Vector3(target.position.x + x, target.position.y + y, transform.position.z);
    }
    private void OnDrawGizmos()
    {
        if (target == null) return;

        Gizmos.color = Color.red;

        // Tọa độ của điểm đầu tiên
        Vector3 previousPoint = Vector3.zero;

        // Vòng lặp để vẽ các đoạn của cardioid
        for (int i = 0; i <= segments; i++)
        {
            // Tính góc hiện tại
            float angle = (i / (float)segments) * 2 * Mathf.PI;

            // Tính toán tọa độ cực
            float r = a * (1 + Mathf.Cos(angle));
            float x = r * Mathf.Cos(angle);
            float y = r * Mathf.Sin(angle);

            // Chuyển đổi tọa độ vào thế giới
            Vector3 currentPoint = new Vector3(target.position.x + x, target.position.y + y, target.position.z);

            // Vẽ đường nối giữa các điểm
            if (i > 0)
            {
                Gizmos.DrawLine(previousPoint, currentPoint);
            }

            previousPoint = currentPoint;
        }
    }
}
