using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class BlendTreeScriptTest : MonoBehaviour
{
    [SerializeField] private Animator _animator;
    [SerializeField] private float _speed;
    private float _t;
    private int _hastT;
    // Start is called before the first frame update
    void Start()
    {
        _hastT = Animator.StringToHash("t");
    }

    // Update is called once per frame
    void Update()
    {

    }
    public void WalkToRun()
    {
        StartCoroutine(WalkToRunCoroutin());
    }
    private IEnumerator WalkToRunCoroutin()
    {
        float timeElapsed = 0;
        while(_t < .5f)
        {
            timeElapsed += _speed * Time.deltaTime;
            _t = Mathf.Lerp(0, .5f, timeElapsed);
            _animator.SetFloat(_hastT, _t);
            yield return null;
        }
    }
    public void RunToWalk()
    {
        StartCoroutine(RunToWalkCoroutin());
    }
    private IEnumerator RunToWalkCoroutin()
    {
        float timeElapsed = 0;
        while (_t < 1)
        {
            timeElapsed += _speed * Time.deltaTime;
            _t = Mathf.Lerp(.5f, 1f, timeElapsed);
            Debug.Log(_t);
            _animator.SetFloat(_hastT, _t);
            yield return null;
        }
    }
    public void RunToIdle()
    {
        StartCoroutine(RunToIdleCoroutin());
    }
    private IEnumerator RunToIdleCoroutin()
    {
        float timeElapsed = 0;
        while(timeElapsed < 1)
        {
            timeElapsed += _speed * Time.deltaTime;
            _t = Mathf.InverseLerp(1, 0, timeElapsed);
            _animator.SetFloat(_hastT, _t);
            yield return null;
        }
    }
}
