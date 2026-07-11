using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class RotateObjectToDirCustom : MonoBehaviour
{
    public Transform target; // Object mà bạn muốn quay tới
    public float rotationSpeed = 90f; // Tốc độ quay (độ/giây)
    public bool rotateClockwise = true; // Biến bool kiểm soát chiều quay
    public float duration = 2f; // Thời gian quay tới target (giây)
    public bool isRotating = false; // Biến để kiểm soát việc quay

    private float elapsedTime = 0f; // Thời gian đã quay
    private float startAngle; // Góc ban đầu
    private float targetAngle; // Góc mục tiêu

    private void Start()
    {
        //StartRotationn(rotateClockwise);
        StartCoroutine(RotateToDirection(target, rotateClockwise));
    }

    void Update()
    {
        //if (isRotating && target != null)
        //{
        //    RotateTowardss();
        //}
    }

    public void StartRotation(bool clockwise)
    {
        rotateClockwise = clockwise;
        isRotating = true;
    }

    public void StopRotation()
    {
        isRotating = false;
    }

    private void RotateTowards()
    {
        // Vector từ object tới target
        Vector3 directionToTarget = target.position - transform.position;

        // Góc mục tiêu trên trục Y
        float targetAngle = Mathf.Atan2(directionToTarget.x, directionToTarget.z) * Mathf.Rad2Deg;

        // Góc hiện tại trên trục Y
        float currentAngle = transform.eulerAngles.y;

        // Tính góc chênh lệch
        float angleDifference = Mathf.DeltaAngle(currentAngle, targetAngle);

        // Xác định chiều quay
        if (rotateClockwise && angleDifference < 0)
        {
            angleDifference += 360f;
        }
        else if (!rotateClockwise && angleDifference > 0)
        {
            angleDifference -= 360f;
        }

        // Tính góc quay mỗi frame
        float step = rotationSpeed * Time.deltaTime;
        float rotationStep = Mathf.Clamp(angleDifference, -step, step);

        // Gán góc quay mới
        transform.rotation = Quaternion.Euler(0, currentAngle + rotationStep, 0);

        // Dừng khi đạt góc mục tiêu
        if (Mathf.Abs(angleDifference) < 0.1f)
        {
            isRotating = false;
        }
    }
    public void StartRotationn(bool clockwise)
    {
        if (target == null) return;

        rotateClockwise = clockwise;
        isRotating = true;
        elapsedTime = 0f;

        // Góc ban đầu và góc mục tiêu
        startAngle = transform.eulerAngles.y;
        Vector3 directionToTarget = target.position - transform.position;
        targetAngle = Mathf.Atan2(directionToTarget.x, directionToTarget.z) * Mathf.Rad2Deg;

        // Điều chỉnh targetAngle dựa trên chiều quay
        if (rotateClockwise && targetAngle < startAngle)
        {
            targetAngle += 360f;
        }
        else if (!rotateClockwise && targetAngle > startAngle)
        {
            targetAngle -= 360f;
        }
    }

    private void RotateTowardss()
    {
        // Tăng thời gian đã quay
        elapsedTime += Time.deltaTime;

        // Tính tỉ lệ thời gian đã trôi qua
        float t = Mathf.Clamp01(elapsedTime / duration);

        // Tính góc hiện tại dựa trên nội suy tuyến tính
        float currentAngle = Mathf.Lerp(startAngle, targetAngle, t);

        // Gán góc quay mới
        transform.rotation = Quaternion.Euler(0, currentAngle, 0);

        // Dừng quay nếu đã hoàn thành
        if (t >= 1f)
        {
            isRotating = false;
        }
    }
    private IEnumerator RotateToDirection(Transform target, bool clockwise)
    {
        float timeElapsed = 0;
        float startAngle = transform.eulerAngles.y;
        Vector3 dir = target.position - transform.position;
        float targetAngle = Mathf.Atan2(dir.x, dir.z) * Mathf.Rad2Deg;
        Debug.Log(startAngle);
        Debug.Log(targetAngle);
        if(clockwise && targetAngle < startAngle)
        {
            targetAngle += 360;
        }else if(!clockwise && targetAngle > startAngle)
        {
            targetAngle -= 360;
        }
        while(timeElapsed < duration)
        {
            timeElapsed += Time.deltaTime;
            float currentAngle = Mathf.Lerp(startAngle, targetAngle, timeElapsed / duration);
            transform.rotation = Quaternion.Euler(0, currentAngle, 0);
            yield return null;
        }
    }
}
