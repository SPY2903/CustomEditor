using UnityEngine;
using DG.Tweening;
using UnityEngine.UI;

public class RandomPointInBoxCollider : MonoBehaviour
{
    public BoxCollider boxCollider;
    public GameObject obj;
    private Vector3 spawnPos;
    public float moveSpeed = 10f;
    public float groundPos = -1.56f;
    public Image img;
    public Gradient gradient;
    public float val;
    void Start()
    {
        if (boxCollider == null)
        {
            boxCollider = GetComponent<BoxCollider>();
        }

        Vector3 randomPoint = GetRandomPointInCollider(boxCollider);
        spawnPos = randomPoint;
        obj.transform.position = randomPoint;
        Debug.Log("Random Point: " + randomPoint);
        // Tọa độ Y ban đầu của object
        float startY = obj.transform.position.y;

        // Tạo một Sequence
        Sequence sequence = DOTween.Sequence();

        // Lần 1: Di chuyển lên 10 đơn vị theo trục Y
        sequence.Append(obj.transform.DOMoveY(startY - 4, moveSpeed).SetEase(Ease.Linear));

        // Lần 2: Di chuyển thêm 2 đơn vị theo trục Y
        sequence.Append(obj.transform.DOMoveY(startY + 12, moveSpeed).SetEase(Ease.Linear));

        // Lần 3: Di chuyển đến Y = -1.56f
        sequence.Append(obj.transform.DOMoveY(-1.56f, moveSpeed).SetEase(Ease.Linear));

        // Chạy chuỗi
        sequence.Play();
    }

    Vector3 GetRandomPointInCollider(BoxCollider collider)
    {
        // Lấy thông tin về kích thước và vị trí
        Vector3 size = collider.size;
        Vector3 center = collider.center;

        // Tính vị trí ngẫu nhiên trong phạm vi của collider
        Vector3 randomPoint = new Vector3(
            Random.Range(-size.x / 2, size.x / 2),
            Random.Range(-size.y / 2, size.y / 2),
            Random.Range(-size.z / 2, size.z / 2)
        );

        // Đưa điểm ngẫu nhiên từ local space sang world space
        return collider.transform.TransformPoint(center + randomPoint);
    }

    private void Update()
    {
        img.color = gradient.Evaluate(val);
    }

}