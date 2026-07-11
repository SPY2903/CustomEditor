using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using ObjectPoolPattern;
public class TestNewPool : MonoBehaviour
{
    [SerializeField] private GameObject _prefab;
    private void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            var a = _prefab.GetFromPool(GroupPool.TestA);
            StartCoroutine(PushToPool(a));
        }
    }
    IEnumerator PushToPool(GameObject go)
    {
        yield return new WaitForSeconds(2f);
        go.PushToPool(GroupPool.TestA);
    }

    private void OnTriggerEnter(Collider other)
    {
        gameObject.PushToPool(GroupPool.TestA);
    }

}
