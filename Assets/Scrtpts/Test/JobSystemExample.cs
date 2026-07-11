using Unity.Burst;
using Unity.Collections;
using Unity.Jobs;
using UnityEngine;
#if UNITY_EDITOR
public class JobSystemExample : MonoBehaviour
{
    [BurstCompile] // Sử dụng Burst Compiler để tăng hiệu suất
    struct SquareJob : IJobParallelFor
    {
        public NativeArray<int> numbers;

        public void Execute(int index)
        {
            numbers[index] *= numbers[index];
        }
    }

    void Start()
    {
        // Tạo một mảng số nguyên
        NativeArray<int> numbers = new NativeArray<int>(new int[] { 1, 2, 3, 4, 5 }, Allocator.TempJob);

        // Tạo và chạy job
        SquareJob job = new SquareJob
        {
            numbers = numbers
        };

        JobHandle handle = job.Schedule(numbers.Length, 1); // Chạy job song song
        handle.Complete(); // Chờ job hoàn thành

        // Hiển thị kết quả
        for (int i = 0; i < numbers.Length; i++)
        {
            Debug.Log(numbers[i]); // Output: 1, 4, 9, 16, 25
        }

        // Giải phóng bộ nhớ
        numbers.Dispose();
    }
}
#endif
