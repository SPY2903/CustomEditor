using System.Collections;
using System.Collections.Generic;
using UnityEngine;
namespace ObjectPoolPattern
{
    public class ObjectPool<T> where T : class
    {
        public static IDictionary<GroupPool, Stack<PooledObject<T>>> dicPool = new Dictionary<GroupPool, Stack<PooledObject<T>>>();

        public static void PushToPool(GroupPool groupPool, GameObject gO, T component = null)
        {
            gO.SetActive(false);
            if (!dicPool.ContainsKey(groupPool))
            {
                Stack<PooledObject<T>> stack = new Stack<PooledObject<T>>();
                PooledObject<T> pooledObject = new PooledObject<T>(gO, component);
                stack.Push(pooledObject);
                dicPool.Add(groupPool, stack);
            }
            else
            {
                PooledObject<T> pooledObject = new PooledObject<T>(gO, component);
                dicPool[groupPool].Push(pooledObject);
            }
        }

        public static PooledObject<T> GetFromPool(GroupPool groupPool, GameObject gO, T component)
        {
            if (!dicPool.ContainsKey(groupPool))
            {
                dicPool.Add(groupPool, new Stack<PooledObject<T>>());
            }

            if (dicPool[groupPool].Count == 0)
            {
                GameObject g = Object.Instantiate(gO);
                PooledObject<T> newPooledObject = new PooledObject<T>(g, component);
                g.SetActive(true);
                return newPooledObject;
            }
            else
            {
                PooledObject<T> pooledObject = dicPool[groupPool].Pop();
                pooledObject.PooledGameObject.SetActive(true);
                return pooledObject;
            }
        }
        public static GameObject GetFromPool(GroupPool groupPool, GameObject gO)
        {
            if (!dicPool.ContainsKey(groupPool))
            {
                dicPool.Add(groupPool, new Stack<PooledObject<T>>());
            }

            if (dicPool[groupPool].Count == 0)
            {
                GameObject g = Object.Instantiate(gO);
                PooledObject<T> newPooledObject = new PooledObject<T>(g, null);
                g.SetActive(true);
                return newPooledObject.PooledGameObject;
            }
            else
            {
                PooledObject<T> pooledObject = dicPool[groupPool].Pop();
                pooledObject.PooledGameObject.SetActive(true);
                return pooledObject.PooledGameObject;
            }
        }
    }
    public class PooledObject<T> where T : class
    {
        public GameObject PooledGameObject;
        public T PooledComponent;
        public PooledObject() { }
        public PooledObject(GameObject pooledGameObject, T pooledComponent)
        {
            PooledGameObject = pooledGameObject;
            PooledComponent = pooledComponent;
        }
        public void SetProperty(GameObject pooledGameObject, T pooledComponent)
        {
            this.PooledGameObject = pooledGameObject;
            this.PooledComponent = pooledComponent;
        }
    }

    // ADD 
    public enum GroupPool
    {
        TestA
    }


    public static class ObjectPoolExtention
    {
        public static void PushToPool<T>(this GameObject gameObject, GroupPool groupPool, T component) where T : class
        {
            ObjectPool<T>.PushToPool(groupPool, gameObject, component);
        }
        public static void PushToPool(this GameObject gameObject, GroupPool groupPool)
        {
            ObjectPool<Component>.PushToPool(groupPool, gameObject, null);
        }
        public static GameObject GetFromPool(this GameObject gameObject, GroupPool groupPool)
        {
            PooledObject<Component> pooledObject = ObjectPool<Component>.GetFromPool(groupPool, gameObject, null);
            return pooledObject?.PooledGameObject;
        }
        public static PooledObject<T> GetFromPool<T>(this GameObject gameObject, GroupPool groupPool, T component) where T : class
        {
            return ObjectPool<T>.GetFromPool(groupPool, gameObject, component);
        }
    }
}
