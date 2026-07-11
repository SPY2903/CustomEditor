using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System.Reflection;
namespace ObserverPattern
{
    //public class Observer<T>
    //{
    //    public static IDictionary<GroupListener, LinkedList<Delegate>> dicObserver = new Dictionary<GroupListener, LinkedList<Delegate>>();
    //    public static IDictionary<GroupListener, LinkedList<KeyValuePair<Delegate, T>>> dicObserverParam = new Dictionary<GroupListener, LinkedList<KeyValuePair<Delegate, T>>>();

    //    public static void AddListener(GroupListener groupListener, Action a)
    //    {
    //        if (!dicObserver.ContainsKey(groupListener))
    //        {
    //            dicObserver[groupListener] = new LinkedList<Delegate>();
    //        }
    //        dicObserver[groupListener].AddLast(a);
    //    }
    //    public static void AddListener(GroupListener groupListener, Action<T> a, T param)
    //    {
    //        if (!dicObserverParam.ContainsKey(groupListener))
    //        {
    //            dicObserverParam[groupListener] = new LinkedList<KeyValuePair<Delegate, T>>();
    //        }
    //        dicObserverParam[groupListener].AddLast(new KeyValuePair<Delegate, T>(a,param));
    //    }
    //    public static void AddListener(GroupListener groupListener, Func<T> f, T returnValue)
    //    {
    //        if (!dicObserver.ContainsKey(groupListener))
    //        {
    //            dicObserver[groupListener] = new LinkedList<Delegate>();
    //        }
    //        dicObserver[groupListener].AddLast((Func<T>)(() => returnValue));
    //    }
    //    public static void AddListener(GroupListener groupListener, Func<T, T> f, T param)
    //    {
    //        if (!dicObserverParam.ContainsKey(groupListener))
    //        {
    //            dicObserverParam[groupListener] = new LinkedList<KeyValuePair<Delegate, T>>();
    //        }
    //        dicObserverParam[groupListener].AddLast(new KeyValuePair<Delegate, T>(f, param));
    //    }
    //    public static void RemoveListener(GroupListener groupListener, Action a)
    //    {
    //        if (dicObserver.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserver[groupListener];
    //            var node = lst.First;
    //            while(node != null)
    //            {
    //                if (node.Value is Action existingAction && existingAction == a)
    //                {
    //                    lst.Remove(node);
    //                    break;
    //                }
    //                node = node.Next;
    //            }
    //        }
    //    }
    //    public static void RemoveListener(GroupListener groupListener, Action<T> a)
    //    {
    //        if (dicObserverParam.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserverParam[groupListener];
    //            var node = lst.First;
    //            while (node != null)
    //            {
    //                if (node.Value.Key is Action<T> existingAction && existingAction == a)
    //                {
    //                    lst.Remove(node);
    //                    break;
    //                }
    //                node = node.Next;
    //            }
    //        }
    //    }
    //    public static void RemoveListener(GroupListener groupListener, Func<T> f)
    //    {
    //        if (dicObserver.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserver[groupListener];
    //            var node = lst.First;
    //            while(node != null)
    //            {
    //                if(node.Value is Func<T> existingFunc && existingFunc == f)
    //                {
    //                    lst.Remove(f);
    //                    break;
    //                }
    //                node = node.Next;
    //            }
    //        }
    //    }
    //    public static void RemoveListener(GroupListener groupListener, Func<T, T> f)
    //    {
    //        if (dicObserverParam.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserverParam[groupListener];
    //            var node = lst.First;
    //            while (node != null)
    //            {
    //                if (node.Value.Key is Func<T, T> existingFunc && existingFunc == f)
    //                {
    //                    lst.Remove(node);
    //                    break;
    //                }
    //                node = node.Next;
    //            }
    //        }
    //    }
    //    public static void Invoke(GroupListener groupListener)
    //    {
    //        if (dicObserver.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserver[groupListener];
    //            foreach(var elem in lst)
    //            {
    //                if (elem is Action a)
    //                {
    //                    a.Invoke();
    //                }
    //                else if(elem is Func<T> f)
    //                {
    //                    f.Invoke();
    //                }
    //            }
    //        }
    //        else if (dicObserverParam.ContainsKey(groupListener))
    //        {
    //            var lst = dicObserverParam[groupListener];
    //            foreach(var elem in lst)
    //            {
    //                if(elem is KeyValuePair<Action<T>, T> a)
    //                {
    //                    a.Key.Invoke(a.Value);
    //                }
    //                else if(elem is KeyValuePair<Func<T, T>, T> f)
    //                {
    //                    f.Key.Invoke(f.Value);
    //                }
    //            }
    //        }
    //        else
    //        {
    //            Debug.LogWarning(groupListener + " has no events registered yet");
    //        }
    //    }
    //}


    //public class Observer
    //{
    //    private static IDictionary<GroupListener, LinkedList<Action>> dicObserverAction = new Dictionary<GroupListener, LinkedList<Action>>();
    //    //private static IDictionary<>
    //}
    public enum GroupListener
    {
        OnClickHandle1,
        OnClickHandle2
    }

    //public class ActionInvoker
    //{
    //    public static void InvokeAction(Delegate action, params object[] parameters)
    //    {
    //        MethodInfo methodInfo = action.GetMethodInfo();
    //        var methodParameters = methodInfo.GetParameters();
    //        Debug.Log($"Number of parameters in the Action: {methodParameters.Length}");

    //        if (methodParameters.Length != parameters.Length)
    //        {
    //            Debug.LogError("Number of parameters does not match!");
    //            return;
    //        }
    //        object target = action.Target; 

    //        if (target == null)
    //        {
    //            methodInfo.Invoke(null, parameters);
    //        }
    //        else
    //        {
    //            methodInfo.Invoke(target, parameters);
    //        }
    //    }
    //}


    public class Observer
    {
        private static Dictionary<GroupListener, Action> _dicObserVerAction = new Dictionary<GroupListener, Action>();
        private static Dictionary<GroupListener, Delegate> _dicObserVerActionSingleParam = new Dictionary<GroupListener, Delegate>();

        public static void AddListener(GroupListener group, Action listener)
        {
            if (_dicObserVerAction.ContainsKey(group))
            {
                _dicObserVerAction[group] = (Action)Delegate.Combine(_dicObserVerAction[group], listener);
            }
            else
            {
                _dicObserVerAction.Add(group, listener);
            }
        }
        public static void AddListener<T>(GroupListener group, Action<T> listener)
        {
            if (_dicObserVerActionSingleParam.ContainsKey(group))
            {
                _dicObserVerActionSingleParam[group] = Delegate.Combine(_dicObserVerActionSingleParam[group], listener);
            }
            else
            {
                _dicObserVerActionSingleParam.Add(group, listener);
            }
        }
        public static void Invoke(GroupListener group)
        {
            if (_dicObserVerAction.ContainsKey(group))
            {
                var listener = _dicObserVerAction[group];
                listener?.Invoke();
            }
        }
        public static void Invoke<T>(GroupListener group, T arg)
        {
            if (_dicObserVerActionSingleParam.ContainsKey(group))
            {
                var listener = _dicObserVerActionSingleParam[group] as Action<T>;
                listener?.Invoke(arg);
            }
        }
        public static void RemoveListener(GroupListener group, Action listener)
        {
            if (_dicObserVerAction.ContainsKey(group))
            {
                _dicObserVerAction[group] = (Action)Delegate.Remove(_dicObserVerAction[group], listener);

                Debug.Log("remove listener");
                if (_dicObserVerAction[group] == null)
                {
                    _dicObserVerAction.Remove(group);
                    Debug.Log("remove group");
                }
            }
        }
        public static void RemoveListener<T>(GroupListener group, Action<T> listener)
        {
            if (_dicObserVerActionSingleParam.ContainsKey(group))
            {
                _dicObserVerActionSingleParam[group] = Delegate.Remove(_dicObserVerActionSingleParam[group], listener);

                if (_dicObserVerActionSingleParam[group] == null)
                {
                    _dicObserVerActionSingleParam.Remove(group);
                }
            }
        }
    }


}
