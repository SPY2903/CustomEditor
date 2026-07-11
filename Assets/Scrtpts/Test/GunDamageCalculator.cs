using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class GunDamageCalculator : MonoBehaviour
{
    // Các thông số vũ khí
    public float damagePerBullet = 20f; // Sát thương mỗi viên đạn
    public float fireRate = 0.15f; // Tốc độ bắn (giây/viên)
    public float timeInSeconds = 1f; // Thời gian tính sát thương (giây)

    private float timeSinceLastShot = 0f; // Thời gian đã trôi qua từ lần bắn trước
    private float totalDamage = 0f; // Tổng sát thương gây ra
    private float timeHoldingMouse = 0f; // Thời gian chuột được giữ
    private bool isMouseHeld = false; // Kiểm tra xem chuột có đang được giữ hay không

    void Update()
    {
        if (Input.GetMouseButton(0))
        {
            timeSinceLastShot += Time.deltaTime;
            timeHoldingMouse += Time.deltaTime;

            if(timeSinceLastShot >= fireRate)
            {
                Shoot(Mathf.FloorToInt(timeHoldingMouse));
                timeSinceLastShot = 0;
            }

            //if(timeHoldingMouse % 1 < Time.deltaTime)
            //{
            //    Debug.Log("Total dame in " + Mathf.FloorToInt(timeHoldingMouse) + " : " + totalDamage);
            //}
            Debug.Log("Total dame in " + timeHoldingMouse + " : " + totalDamage);
        }
        if (Input.GetMouseButtonUp(0))
        {
            totalDamage = 0;
            timeHoldingMouse = 0;
        }
    }

    void Shoot(int time)
    {
        totalDamage = damagePerBullet * (1 / fireRate) * time; 
    }
}
