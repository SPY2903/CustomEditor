var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i378 = root || request.c( 'UnityEngine.JointSpring' )
  var i379 = data
  i378.spring = i379[0]
  i378.damper = i379[1]
  i378.targetPosition = i379[2]
  return i378
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointMotor' )
  var i381 = data
  i380.m_TargetVelocity = i381[0]
  i380.m_Force = i381[1]
  i380.m_FreeSpin = i381[2]
  return i380
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i382 = root || request.c( 'UnityEngine.JointLimits' )
  var i383 = data
  i382.m_Min = i383[0]
  i382.m_Max = i383[1]
  i382.m_Bounciness = i383[2]
  i382.m_BounceMinVelocity = i383[3]
  i382.m_ContactDistance = i383[4]
  i382.minBounce = i383[5]
  i382.maxBounce = i383[6]
  return i382
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i384 = root || request.c( 'UnityEngine.JointDrive' )
  var i385 = data
  i384.m_PositionSpring = i385[0]
  i384.m_PositionDamper = i385[1]
  i384.m_MaximumForce = i385[2]
  i384.m_UseAcceleration = i385[3]
  return i384
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i386 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i387 = data
  i386.m_Spring = i387[0]
  i386.m_Damper = i387[1]
  return i386
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i388 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i389 = data
  i388.m_Limit = i389[0]
  i388.m_Bounciness = i389[1]
  i388.m_ContactDistance = i389[2]
  return i388
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i390 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i391 = data
  i390.m_ExtremumSlip = i391[0]
  i390.m_ExtremumValue = i391[1]
  i390.m_AsymptoteSlip = i391[2]
  i390.m_AsymptoteValue = i391[3]
  i390.m_Stiffness = i391[4]
  return i390
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i392 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i393 = data
  i392.m_LowerAngle = i393[0]
  i392.m_UpperAngle = i393[1]
  return i392
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i394 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i395 = data
  i394.m_MotorSpeed = i395[0]
  i394.m_MaximumMotorTorque = i395[1]
  return i394
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i396 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i397 = data
  i396.m_DampingRatio = i397[0]
  i396.m_Frequency = i397[1]
  i396.m_Angle = i397[2]
  return i396
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i398 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i399 = data
  i398.m_LowerTranslation = i399[0]
  i398.m_UpperTranslation = i399[1]
  return i398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i401 = data
  i400.position = new pc.Vec3( i401[0], i401[1], i401[2] )
  i400.scale = new pc.Vec3( i401[3], i401[4], i401[5] )
  i400.rotation = new pc.Quat(i401[6], i401[7], i401[8], i401[9])
  return i400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i403 = data
  request.r(i403[0], i403[1], 0, i402, 'sharedMesh')
  return i402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i405 = data
  request.r(i405[0], i405[1], 0, i404, 'additionalVertexStreams')
  i404.enabled = !!i405[2]
  request.r(i405[3], i405[4], 0, i404, 'sharedMaterial')
  var i407 = i405[5]
  var i406 = []
  for(var i = 0; i < i407.length; i += 2) {
  request.r(i407[i + 0], i407[i + 1], 2, i406, '')
  }
  i404.sharedMaterials = i406
  i404.receiveShadows = !!i405[6]
  i404.shadowCastingMode = i405[7]
  i404.sortingLayerID = i405[8]
  i404.sortingOrder = i405[9]
  i404.lightmapIndex = i405[10]
  i404.lightmapSceneIndex = i405[11]
  i404.lightmapScaleOffset = new pc.Vec4( i405[12], i405[13], i405[14], i405[15] )
  i404.lightProbeUsage = i405[16]
  i404.reflectionProbeUsage = i405[17]
  return i404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i411 = data
  i410.center = new pc.Vec3( i411[0], i411[1], i411[2] )
  i410.size = new pc.Vec3( i411[3], i411[4], i411[5] )
  i410.enabled = !!i411[6]
  i410.isTrigger = !!i411[7]
  request.r(i411[8], i411[9], 0, i410, 'material')
  return i410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i413 = data
  i412.name = i413[0]
  i412.tagId = i413[1]
  i412.enabled = !!i413[2]
  i412.isStatic = !!i413[3]
  i412.layer = i413[4]
  return i412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i415 = data
  i414.name = i415[0]
  i414.halfPrecision = !!i415[1]
  i414.useUInt32IndexFormat = !!i415[2]
  i414.vertexCount = i415[3]
  i414.aabb = i415[4]
  var i417 = i415[5]
  var i416 = []
  for(var i = 0; i < i417.length; i += 1) {
    i416.push( !!i417[i + 0] );
  }
  i414.streams = i416
  i414.vertices = i415[6]
  var i419 = i415[7]
  var i418 = []
  for(var i = 0; i < i419.length; i += 1) {
    i418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i419[i + 0]) );
  }
  i414.subMeshes = i418
  var i421 = i415[8]
  var i420 = []
  for(var i = 0; i < i421.length; i += 16) {
    i420.push( new pc.Mat4().setData(i421[i + 0], i421[i + 1], i421[i + 2], i421[i + 3],  i421[i + 4], i421[i + 5], i421[i + 6], i421[i + 7],  i421[i + 8], i421[i + 9], i421[i + 10], i421[i + 11],  i421[i + 12], i421[i + 13], i421[i + 14], i421[i + 15]) );
  }
  i414.bindposes = i420
  var i423 = i415[9]
  var i422 = []
  for(var i = 0; i < i423.length; i += 1) {
    i422.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i423[i + 0]) );
  }
  i414.blendShapes = i422
  return i414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i429 = data
  i428.triangles = i429[0]
  return i428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i435 = data
  i434.name = i435[0]
  var i437 = i435[1]
  var i436 = []
  for(var i = 0; i < i437.length; i += 1) {
    i436.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i437[i + 0]) );
  }
  i434.frames = i436
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i438 = root || new pc.UnityMaterial()
  var i439 = data
  i438.name = i439[0]
  request.r(i439[1], i439[2], 0, i438, 'shader')
  i438.renderQueue = i439[3]
  i438.enableInstancing = !!i439[4]
  var i441 = i439[5]
  var i440 = []
  for(var i = 0; i < i441.length; i += 1) {
    i440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i441[i + 0]) );
  }
  i438.floatParameters = i440
  var i443 = i439[6]
  var i442 = []
  for(var i = 0; i < i443.length; i += 1) {
    i442.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i443[i + 0]) );
  }
  i438.colorParameters = i442
  var i445 = i439[7]
  var i444 = []
  for(var i = 0; i < i445.length; i += 1) {
    i444.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i445[i + 0]) );
  }
  i438.vectorParameters = i444
  var i447 = i439[8]
  var i446 = []
  for(var i = 0; i < i447.length; i += 1) {
    i446.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i447[i + 0]) );
  }
  i438.textureParameters = i446
  var i449 = i439[9]
  var i448 = []
  for(var i = 0; i < i449.length; i += 1) {
    i448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i449[i + 0]) );
  }
  i438.materialFlags = i448
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i453 = data
  i452.name = i453[0]
  i452.value = i453[1]
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i457 = data
  i456.name = i457[0]
  i456.value = new pc.Color(i457[1], i457[2], i457[3], i457[4])
  return i456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i461 = data
  i460.name = i461[0]
  i460.value = new pc.Vec4( i461[1], i461[2], i461[3], i461[4] )
  return i460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i465 = data
  i464.name = i465[0]
  request.r(i465[1], i465[2], 0, i464, 'value')
  return i464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i469 = data
  i468.name = i469[0]
  i468.enabled = !!i469[1]
  return i468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i471 = data
  i470.mass = i471[0]
  i470.drag = i471[1]
  i470.angularDrag = i471[2]
  i470.useGravity = !!i471[3]
  i470.isKinematic = !!i471[4]
  i470.constraints = i471[5]
  i470.maxAngularVelocity = i471[6]
  i470.collisionDetectionMode = i471[7]
  i470.interpolation = i471[8]
  return i470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i473 = data
  i472.name = i473[0]
  i472.width = i473[1]
  i472.height = i473[2]
  i472.mipmapCount = i473[3]
  i472.anisoLevel = i473[4]
  i472.filterMode = i473[5]
  i472.hdr = !!i473[6]
  i472.format = i473[7]
  i472.wrapMode = i473[8]
  i472.alphaIsTransparency = !!i473[9]
  i472.alphaSource = i473[10]
  i472.graphicsFormat = i473[11]
  i472.sRGBTexture = !!i473[12]
  i472.desiredColorSpace = i473[13]
  i472.wrapU = i473[14]
  i472.wrapV = i473[15]
  return i472
}

Deserializers["TestNewPool"] = function (request, data, root) {
  var i474 = root || request.c( 'TestNewPool' )
  var i475 = data
  request.r(i475[0], i475[1], 0, i474, '_prefab')
  return i474
}

Deserializers["TestObserver"] = function (request, data, root) {
  var i476 = root || request.c( 'TestObserver' )
  var i477 = data
  return i476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i479 = data
  i478.name = i479[0]
  i478.atlasId = i479[1]
  i478.mipmapCount = i479[2]
  i478.hdr = !!i479[3]
  i478.size = i479[4]
  i478.anisoLevel = i479[5]
  i478.filterMode = i479[6]
  var i481 = i479[7]
  var i480 = []
  for(var i = 0; i < i481.length; i += 4) {
    i480.push( UnityEngine.Rect.MinMaxRect(i481[i + 0], i481[i + 1], i481[i + 2], i481[i + 3]) );
  }
  i478.rects = i480
  i478.wrapU = i479[8]
  i478.wrapV = i479[9]
  return i478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i485 = data
  i484.name = i485[0]
  i484.index = i485[1]
  i484.startup = !!i485[2]
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i487 = data
  i486.enabled = !!i487[0]
  i486.aspect = i487[1]
  i486.orthographic = !!i487[2]
  i486.orthographicSize = i487[3]
  i486.backgroundColor = new pc.Color(i487[4], i487[5], i487[6], i487[7])
  i486.nearClipPlane = i487[8]
  i486.farClipPlane = i487[9]
  i486.fieldOfView = i487[10]
  i486.depth = i487[11]
  i486.clearFlags = i487[12]
  i486.cullingMask = i487[13]
  i486.rect = i487[14]
  request.r(i487[15], i487[16], 0, i486, 'targetTexture')
  i486.usePhysicalProperties = !!i487[17]
  i486.focalLength = i487[18]
  i486.sensorSize = new pc.Vec2( i487[19], i487[20] )
  i486.lensShift = new pc.Vec2( i487[21], i487[22] )
  i486.gateFit = i487[23]
  return i486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i489 = data
  i488.enabled = !!i489[0]
  i488.type = i489[1]
  i488.color = new pc.Color(i489[2], i489[3], i489[4], i489[5])
  i488.cullingMask = i489[6]
  i488.intensity = i489[7]
  i488.range = i489[8]
  i488.spotAngle = i489[9]
  i488.shadows = i489[10]
  i488.shadowNormalBias = i489[11]
  i488.shadowBias = i489[12]
  i488.shadowStrength = i489[13]
  i488.shadowResolution = i489[14]
  i488.lightmapBakeType = i489[15]
  i488.renderMode = i489[16]
  request.r(i489[17], i489[18], 0, i488, 'cookie')
  i488.cookieSize = i489[19]
  return i488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i491 = data
  i490.ambientIntensity = i491[0]
  i490.reflectionIntensity = i491[1]
  i490.ambientMode = i491[2]
  i490.ambientLight = new pc.Color(i491[3], i491[4], i491[5], i491[6])
  i490.ambientSkyColor = new pc.Color(i491[7], i491[8], i491[9], i491[10])
  i490.ambientGroundColor = new pc.Color(i491[11], i491[12], i491[13], i491[14])
  i490.ambientEquatorColor = new pc.Color(i491[15], i491[16], i491[17], i491[18])
  i490.fogColor = new pc.Color(i491[19], i491[20], i491[21], i491[22])
  i490.fogEndDistance = i491[23]
  i490.fogStartDistance = i491[24]
  i490.fogDensity = i491[25]
  i490.fog = !!i491[26]
  request.r(i491[27], i491[28], 0, i490, 'skybox')
  i490.fogMode = i491[29]
  var i493 = i491[30]
  var i492 = []
  for(var i = 0; i < i493.length; i += 1) {
    i492.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i493[i + 0]) );
  }
  i490.lightmaps = i492
  i490.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i491[31], i490.lightProbes)
  i490.lightmapsMode = i491[32]
  i490.mixedBakeMode = i491[33]
  i490.environmentLightingMode = i491[34]
  i490.ambientProbe = new pc.SphericalHarmonicsL2(i491[35])
  i490.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i491[36])
  i490.useReferenceAmbientProbe = !!i491[37]
  request.r(i491[38], i491[39], 0, i490, 'customReflection')
  request.r(i491[40], i491[41], 0, i490, 'defaultReflection')
  i490.defaultReflectionMode = i491[42]
  i490.defaultReflectionResolution = i491[43]
  i490.sunLightObjectId = i491[44]
  i490.pixelLightCount = i491[45]
  i490.defaultReflectionHDR = !!i491[46]
  i490.hasLightDataAsset = !!i491[47]
  i490.hasManualGenerate = !!i491[48]
  return i490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'lightmapColor')
  request.r(i497[2], i497[3], 0, i496, 'lightmapDirection')
  return i496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i498 = root || new UnityEngine.LightProbes()
  var i499 = data
  return i498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i507 = data
  var i509 = i507[0]
  var i508 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i509.length; i += 1) {
    i508.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i509[i + 0]));
  }
  i506.ShaderCompilationErrors = i508
  i506.name = i507[1]
  i506.guid = i507[2]
  var i511 = i507[3]
  var i510 = []
  for(var i = 0; i < i511.length; i += 1) {
    i510.push( i511[i + 0] );
  }
  i506.shaderDefinedKeywords = i510
  var i513 = i507[4]
  var i512 = []
  for(var i = 0; i < i513.length; i += 1) {
    i512.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i513[i + 0]) );
  }
  i506.passes = i512
  var i515 = i507[5]
  var i514 = []
  for(var i = 0; i < i515.length; i += 1) {
    i514.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i515[i + 0]) );
  }
  i506.usePasses = i514
  var i517 = i507[6]
  var i516 = []
  for(var i = 0; i < i517.length; i += 1) {
    i516.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i517[i + 0]) );
  }
  i506.defaultParameterValues = i516
  request.r(i507[7], i507[8], 0, i506, 'unityFallbackShader')
  i506.readDepth = !!i507[9]
  i506.isCreatedByShaderGraph = !!i507[10]
  i506.usedBatchUniforms = i507[11]
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i521 = data
  i520.shaderName = i521[0]
  i520.errorMessage = i521[1]
  return i520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i526 = root || new pc.UnityShaderPass()
  var i527 = data
  i526.id = i527[0]
  i526.subShaderIndex = i527[1]
  i526.name = i527[2]
  i526.passType = i527[3]
  i526.grabPassTextureName = i527[4]
  i526.usePass = !!i527[5]
  i526.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[6], i526.zTest)
  i526.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[7], i526.zWrite)
  i526.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[8], i526.culling)
  i526.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i527[9], i526.blending)
  i526.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i527[10], i526.alphaBlending)
  i526.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[11], i526.colorWriteMask)
  i526.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[12], i526.offsetUnits)
  i526.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[13], i526.offsetFactor)
  i526.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[14], i526.stencilRef)
  i526.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[15], i526.stencilReadMask)
  i526.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i527[16], i526.stencilWriteMask)
  i526.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i527[17], i526.stencilOp)
  i526.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i527[18], i526.stencilOpFront)
  i526.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i527[19], i526.stencilOpBack)
  var i529 = i527[20]
  var i528 = []
  for(var i = 0; i < i529.length; i += 1) {
    i528.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i529[i + 0]) );
  }
  i526.tags = i528
  var i531 = i527[21]
  var i530 = []
  for(var i = 0; i < i531.length; i += 1) {
    i530.push( i531[i + 0] );
  }
  i526.passDefinedKeywords = i530
  var i533 = i527[22]
  var i532 = []
  for(var i = 0; i < i533.length; i += 1) {
    i532.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i533[i + 0]) );
  }
  i526.passDefinedKeywordGroups = i532
  var i535 = i527[23]
  var i534 = []
  for(var i = 0; i < i535.length; i += 1) {
    i534.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i535[i + 0]) );
  }
  i526.variants = i534
  var i537 = i527[24]
  var i536 = []
  for(var i = 0; i < i537.length; i += 1) {
    i536.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i537[i + 0]) );
  }
  i526.excludedVariants = i536
  i526.hasDepthReader = !!i527[25]
  return i526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i539 = data
  i538.val = i539[0]
  i538.name = i539[1]
  return i538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i541 = data
  i540.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i541[0], i540.src)
  i540.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i541[1], i540.dst)
  i540.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i541[2], i540.op)
  return i540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i543 = data
  i542.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i543[0], i542.pass)
  i542.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i543[1], i542.fail)
  i542.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i543[2], i542.zFail)
  i542.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i543[3], i542.comp)
  return i542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i547 = data
  i546.name = i547[0]
  i546.value = i547[1]
  return i546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i551 = data
  var i553 = i551[0]
  var i552 = []
  for(var i = 0; i < i553.length; i += 1) {
    i552.push( i553[i + 0] );
  }
  i550.keywords = i552
  i550.hasDiscard = !!i551[1]
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i557 = data
  i556.passId = i557[0]
  i556.subShaderIndex = i557[1]
  var i559 = i557[2]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( i559[i + 0] );
  }
  i556.keywords = i558
  i556.vertexProgram = i557[3]
  i556.fragmentProgram = i557[4]
  i556.compiledForWebGL2 = !!i557[5]
  i556.readDepth = !!i557[6]
  return i556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i563 = data
  request.r(i563[0], i563[1], 0, i562, 'shader')
  i562.pass = i563[2]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i567 = data
  i566.name = i567[0]
  i566.type = i567[1]
  i566.value = new pc.Vec4( i567[2], i567[3], i567[4], i567[5] )
  i566.textureValue = i567[6]
  i566.shaderPropertyFlag = i567[7]
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i569 = data
  i568.name = i569[0]
  i568.ascent = i569[1]
  i568.originalLineHeight = i569[2]
  i568.fontSize = i569[3]
  var i571 = i569[4]
  var i570 = []
  for(var i = 0; i < i571.length; i += 1) {
    i570.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i571[i + 0]) );
  }
  i568.characterInfo = i570
  request.r(i569[5], i569[6], 0, i568, 'texture')
  i568.originalFontSize = i569[7]
  return i568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i575 = data
  i574.index = i575[0]
  i574.advance = i575[1]
  i574.bearing = i575[2]
  i574.glyphWidth = i575[3]
  i574.glyphHeight = i575[4]
  i574.minX = i575[5]
  i574.maxX = i575[6]
  i574.minY = i575[7]
  i574.maxY = i575[8]
  i574.uvBottomLeftX = i575[9]
  i574.uvBottomLeftY = i575[10]
  i574.uvBottomRightX = i575[11]
  i574.uvBottomRightY = i575[12]
  i574.uvTopLeftX = i575[13]
  i574.uvTopLeftY = i575[14]
  i574.uvTopRightX = i575[15]
  i574.uvTopRightY = i575[16]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i577 = data
  i576.name = i577[0]
  i576.bytes64 = i577[1]
  i576.data = i577[2]
  return i576
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i578 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i579 = data
  i578.useSafeMode = !!i579[0]
  i578.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i579[1], i578.safeModeOptions)
  i578.timeScale = i579[2]
  i578.unscaledTimeScale = i579[3]
  i578.useSmoothDeltaTime = !!i579[4]
  i578.maxSmoothUnscaledTime = i579[5]
  i578.rewindCallbackMode = i579[6]
  i578.showUnityEditorReport = !!i579[7]
  i578.logBehaviour = i579[8]
  i578.drawGizmos = !!i579[9]
  i578.defaultRecyclable = !!i579[10]
  i578.defaultAutoPlay = i579[11]
  i578.defaultUpdateType = i579[12]
  i578.defaultTimeScaleIndependent = !!i579[13]
  i578.defaultEaseType = i579[14]
  i578.defaultEaseOvershootOrAmplitude = i579[15]
  i578.defaultEasePeriod = i579[16]
  i578.defaultAutoKill = !!i579[17]
  i578.defaultLoopType = i579[18]
  i578.debugMode = !!i579[19]
  i578.debugStoreTargetId = !!i579[20]
  i578.showPreviewPanel = !!i579[21]
  i578.storeSettingsLocation = i579[22]
  i578.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i579[23], i578.modules)
  i578.createASMDEF = !!i579[24]
  i578.showPlayingTweens = !!i579[25]
  i578.showPausedTweens = !!i579[26]
  return i578
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i580 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i581 = data
  i580.logBehaviour = i581[0]
  i580.nestedTweenFailureBehaviour = i581[1]
  return i580
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i582 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i583 = data
  i582.showPanel = !!i583[0]
  i582.audioEnabled = !!i583[1]
  i582.physicsEnabled = !!i583[2]
  i582.physics2DEnabled = !!i583[3]
  i582.spriteEnabled = !!i583[4]
  i582.uiEnabled = !!i583[5]
  i582.textMeshProEnabled = !!i583[6]
  i582.tk2DEnabled = !!i583[7]
  i582.deAudioEnabled = !!i583[8]
  i582.deUnityExtendedEnabled = !!i583[9]
  i582.epoOutlineEnabled = !!i583[10]
  return i582
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i584 = root || request.c( 'TMPro.TMP_Settings' )
  var i585 = data
  i584.m_enableWordWrapping = !!i585[0]
  i584.m_enableKerning = !!i585[1]
  i584.m_enableExtraPadding = !!i585[2]
  i584.m_enableTintAllSprites = !!i585[3]
  i584.m_enableParseEscapeCharacters = !!i585[4]
  i584.m_EnableRaycastTarget = !!i585[5]
  i584.m_GetFontFeaturesAtRuntime = !!i585[6]
  i584.m_missingGlyphCharacter = i585[7]
  i584.m_warningsDisabled = !!i585[8]
  request.r(i585[9], i585[10], 0, i584, 'm_defaultFontAsset')
  i584.m_defaultFontAssetPath = i585[11]
  i584.m_defaultFontSize = i585[12]
  i584.m_defaultAutoSizeMinRatio = i585[13]
  i584.m_defaultAutoSizeMaxRatio = i585[14]
  i584.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i585[15], i585[16] )
  i584.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i585[17], i585[18] )
  i584.m_autoSizeTextContainer = !!i585[19]
  i584.m_IsTextObjectScaleStatic = !!i585[20]
  var i587 = i585[21]
  var i586 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i587.length; i += 2) {
  request.r(i587[i + 0], i587[i + 1], 1, i586, '')
  }
  i584.m_fallbackFontAssets = i586
  i584.m_matchMaterialPreset = !!i585[22]
  request.r(i585[23], i585[24], 0, i584, 'm_defaultSpriteAsset')
  i584.m_defaultSpriteAssetPath = i585[25]
  i584.m_enableEmojiSupport = !!i585[26]
  i584.m_MissingCharacterSpriteUnicode = i585[27]
  i584.m_defaultColorGradientPresetsPath = i585[28]
  request.r(i585[29], i585[30], 0, i584, 'm_defaultStyleSheet')
  i584.m_StyleSheetsResourcePath = i585[31]
  request.r(i585[32], i585[33], 0, i584, 'm_leadingCharacters')
  request.r(i585[34], i585[35], 0, i584, 'm_followingCharacters')
  i584.m_UseModernHangulLineBreakingRules = !!i585[36]
  return i584
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i590 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i591 = data
  i590.hashCode = i591[0]
  request.r(i591[1], i591[2], 0, i590, 'material')
  i590.materialHashCode = i591[3]
  request.r(i591[4], i591[5], 0, i590, 'atlas')
  i590.normalStyle = i591[6]
  i590.normalSpacingOffset = i591[7]
  i590.boldStyle = i591[8]
  i590.boldSpacing = i591[9]
  i590.italicStyle = i591[10]
  i590.tabSize = i591[11]
  i590.m_Version = i591[12]
  i590.m_SourceFontFileGUID = i591[13]
  request.r(i591[14], i591[15], 0, i590, 'm_SourceFontFile_EditorRef')
  request.r(i591[16], i591[17], 0, i590, 'm_SourceFontFile')
  i590.m_AtlasPopulationMode = i591[18]
  i590.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i591[19], i590.m_FaceInfo)
  var i593 = i591[20]
  var i592 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i593.length; i += 1) {
    i592.add(request.d('UnityEngine.TextCore.Glyph', i593[i + 0]));
  }
  i590.m_GlyphTable = i592
  var i595 = i591[21]
  var i594 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i595.length; i += 1) {
    i594.add(request.d('TMPro.TMP_Character', i595[i + 0]));
  }
  i590.m_CharacterTable = i594
  var i597 = i591[22]
  var i596 = []
  for(var i = 0; i < i597.length; i += 2) {
  request.r(i597[i + 0], i597[i + 1], 2, i596, '')
  }
  i590.m_AtlasTextures = i596
  i590.m_AtlasTextureIndex = i591[23]
  i590.m_IsMultiAtlasTexturesEnabled = !!i591[24]
  i590.m_ClearDynamicDataOnBuild = !!i591[25]
  var i599 = i591[26]
  var i598 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i599.length; i += 1) {
    i598.add(request.d('UnityEngine.TextCore.GlyphRect', i599[i + 0]));
  }
  i590.m_UsedGlyphRects = i598
  var i601 = i591[27]
  var i600 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i601.length; i += 1) {
    i600.add(request.d('UnityEngine.TextCore.GlyphRect', i601[i + 0]));
  }
  i590.m_FreeGlyphRects = i600
  i590.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i591[28], i590.m_fontInfo)
  i590.m_AtlasWidth = i591[29]
  i590.m_AtlasHeight = i591[30]
  i590.m_AtlasPadding = i591[31]
  i590.m_AtlasRenderMode = i591[32]
  var i603 = i591[33]
  var i602 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i603.length; i += 1) {
    i602.add(request.d('TMPro.TMP_Glyph', i603[i + 0]));
  }
  i590.m_glyphInfoList = i602
  i590.m_KerningTable = request.d('TMPro.KerningTable', i591[34], i590.m_KerningTable)
  i590.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i591[35], i590.m_FontFeatureTable)
  var i605 = i591[36]
  var i604 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i605.length; i += 2) {
  request.r(i605[i + 0], i605[i + 1], 1, i604, '')
  }
  i590.fallbackFontAssets = i604
  var i607 = i591[37]
  var i606 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i607.length; i += 2) {
  request.r(i607[i + 0], i607[i + 1], 1, i606, '')
  }
  i590.m_FallbackFontAssetTable = i606
  i590.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i591[38], i590.m_CreationSettings)
  var i609 = i591[39]
  var i608 = []
  for(var i = 0; i < i609.length; i += 1) {
    i608.push( request.d('TMPro.TMP_FontWeightPair', i609[i + 0]) );
  }
  i590.m_FontWeightTable = i608
  var i611 = i591[40]
  var i610 = []
  for(var i = 0; i < i611.length; i += 1) {
    i610.push( request.d('TMPro.TMP_FontWeightPair', i611[i + 0]) );
  }
  i590.fontWeights = i610
  return i590
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i612 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i613 = data
  i612.m_FaceIndex = i613[0]
  i612.m_FamilyName = i613[1]
  i612.m_StyleName = i613[2]
  i612.m_PointSize = i613[3]
  i612.m_Scale = i613[4]
  i612.m_UnitsPerEM = i613[5]
  i612.m_LineHeight = i613[6]
  i612.m_AscentLine = i613[7]
  i612.m_CapLine = i613[8]
  i612.m_MeanLine = i613[9]
  i612.m_Baseline = i613[10]
  i612.m_DescentLine = i613[11]
  i612.m_SuperscriptOffset = i613[12]
  i612.m_SuperscriptSize = i613[13]
  i612.m_SubscriptOffset = i613[14]
  i612.m_SubscriptSize = i613[15]
  i612.m_UnderlineOffset = i613[16]
  i612.m_UnderlineThickness = i613[17]
  i612.m_StrikethroughOffset = i613[18]
  i612.m_StrikethroughThickness = i613[19]
  i612.m_TabWidth = i613[20]
  return i612
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i616 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i617 = data
  i616.m_Index = i617[0]
  i616.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i617[1], i616.m_Metrics)
  i616.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i617[2], i616.m_GlyphRect)
  i616.m_Scale = i617[3]
  i616.m_AtlasIndex = i617[4]
  i616.m_ClassDefinitionType = i617[5]
  return i616
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i618 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i619 = data
  i618.m_Width = i619[0]
  i618.m_Height = i619[1]
  i618.m_HorizontalBearingX = i619[2]
  i618.m_HorizontalBearingY = i619[3]
  i618.m_HorizontalAdvance = i619[4]
  return i618
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i620 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i621 = data
  i620.m_X = i621[0]
  i620.m_Y = i621[1]
  i620.m_Width = i621[2]
  i620.m_Height = i621[3]
  return i620
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i624 = root || request.c( 'TMPro.TMP_Character' )
  var i625 = data
  i624.m_ElementType = i625[0]
  i624.m_Unicode = i625[1]
  i624.m_GlyphIndex = i625[2]
  i624.m_Scale = i625[3]
  return i624
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i630 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i631 = data
  i630.Name = i631[0]
  i630.PointSize = i631[1]
  i630.Scale = i631[2]
  i630.CharacterCount = i631[3]
  i630.LineHeight = i631[4]
  i630.Baseline = i631[5]
  i630.Ascender = i631[6]
  i630.CapHeight = i631[7]
  i630.Descender = i631[8]
  i630.CenterLine = i631[9]
  i630.SuperscriptOffset = i631[10]
  i630.SubscriptOffset = i631[11]
  i630.SubSize = i631[12]
  i630.Underline = i631[13]
  i630.UnderlineThickness = i631[14]
  i630.strikethrough = i631[15]
  i630.strikethroughThickness = i631[16]
  i630.TabWidth = i631[17]
  i630.Padding = i631[18]
  i630.AtlasWidth = i631[19]
  i630.AtlasHeight = i631[20]
  return i630
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i634 = root || request.c( 'TMPro.TMP_Glyph' )
  var i635 = data
  i634.id = i635[0]
  i634.x = i635[1]
  i634.y = i635[2]
  i634.width = i635[3]
  i634.height = i635[4]
  i634.xOffset = i635[5]
  i634.yOffset = i635[6]
  i634.xAdvance = i635[7]
  i634.scale = i635[8]
  return i634
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i636 = root || request.c( 'TMPro.KerningTable' )
  var i637 = data
  var i639 = i637[0]
  var i638 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i639.length; i += 1) {
    i638.add(request.d('TMPro.KerningPair', i639[i + 0]));
  }
  i636.kerningPairs = i638
  return i636
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i642 = root || request.c( 'TMPro.KerningPair' )
  var i643 = data
  i642.xOffset = i643[0]
  i642.m_FirstGlyph = i643[1]
  i642.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i643[2], i642.m_FirstGlyphAdjustments)
  i642.m_SecondGlyph = i643[3]
  i642.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i643[4], i642.m_SecondGlyphAdjustments)
  i642.m_IgnoreSpacingAdjustments = !!i643[5]
  return i642
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i644 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i645 = data
  var i647 = i645[0]
  var i646 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i647.length; i += 1) {
    i646.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i647[i + 0]));
  }
  i644.m_GlyphPairAdjustmentRecords = i646
  return i644
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i650 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i651 = data
  i650.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i651[0], i650.m_FirstAdjustmentRecord)
  i650.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i651[1], i650.m_SecondAdjustmentRecord)
  i650.m_FeatureLookupFlags = i651[2]
  return i650
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i652 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i653 = data
  i652.m_GlyphIndex = i653[0]
  i652.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i653[1], i652.m_GlyphValueRecord)
  return i652
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i654 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i655 = data
  i654.m_XPlacement = i655[0]
  i654.m_YPlacement = i655[1]
  i654.m_XAdvance = i655[2]
  i654.m_YAdvance = i655[3]
  return i654
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i656 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i657 = data
  i656.sourceFontFileName = i657[0]
  i656.sourceFontFileGUID = i657[1]
  i656.pointSizeSamplingMode = i657[2]
  i656.pointSize = i657[3]
  i656.padding = i657[4]
  i656.packingMode = i657[5]
  i656.atlasWidth = i657[6]
  i656.atlasHeight = i657[7]
  i656.characterSetSelectionMode = i657[8]
  i656.characterSequence = i657[9]
  i656.referencedFontAssetGUID = i657[10]
  i656.referencedTextAssetGUID = i657[11]
  i656.fontStyle = i657[12]
  i656.fontStyleModifier = i657[13]
  i656.renderMode = i657[14]
  i656.includeFontFeatures = !!i657[15]
  return i656
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i660 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i661 = data
  request.r(i661[0], i661[1], 0, i660, 'regularTypeface')
  request.r(i661[2], i661[3], 0, i660, 'italicTypeface')
  return i660
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i662 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i663 = data
  i662.hashCode = i663[0]
  request.r(i663[1], i663[2], 0, i662, 'material')
  i662.materialHashCode = i663[3]
  request.r(i663[4], i663[5], 0, i662, 'spriteSheet')
  var i665 = i663[6]
  var i664 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i665.length; i += 1) {
    i664.add(request.d('TMPro.TMP_Sprite', i665[i + 0]));
  }
  i662.spriteInfoList = i664
  var i667 = i663[7]
  var i666 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i667.length; i += 2) {
  request.r(i667[i + 0], i667[i + 1], 1, i666, '')
  }
  i662.fallbackSpriteAssets = i666
  i662.m_Version = i663[8]
  i662.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i663[9], i662.m_FaceInfo)
  var i669 = i663[10]
  var i668 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i669.length; i += 1) {
    i668.add(request.d('TMPro.TMP_SpriteCharacter', i669[i + 0]));
  }
  i662.m_SpriteCharacterTable = i668
  var i671 = i663[11]
  var i670 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i671.length; i += 1) {
    i670.add(request.d('TMPro.TMP_SpriteGlyph', i671[i + 0]));
  }
  i662.m_SpriteGlyphTable = i670
  return i662
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i674 = root || request.c( 'TMPro.TMP_Sprite' )
  var i675 = data
  i674.name = i675[0]
  i674.hashCode = i675[1]
  i674.unicode = i675[2]
  i674.pivot = new pc.Vec2( i675[3], i675[4] )
  request.r(i675[5], i675[6], 0, i674, 'sprite')
  i674.id = i675[7]
  i674.x = i675[8]
  i674.y = i675[9]
  i674.width = i675[10]
  i674.height = i675[11]
  i674.xOffset = i675[12]
  i674.yOffset = i675[13]
  i674.xAdvance = i675[14]
  i674.scale = i675[15]
  return i674
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i680 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i681 = data
  i680.m_Name = i681[0]
  i680.m_HashCode = i681[1]
  i680.m_ElementType = i681[2]
  i680.m_Unicode = i681[3]
  i680.m_GlyphIndex = i681[4]
  i680.m_Scale = i681[5]
  return i680
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i684 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i685 = data
  request.r(i685[0], i685[1], 0, i684, 'sprite')
  i684.m_Index = i685[2]
  i684.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i685[3], i684.m_Metrics)
  i684.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i685[4], i684.m_GlyphRect)
  i684.m_Scale = i685[5]
  i684.m_AtlasIndex = i685[6]
  i684.m_ClassDefinitionType = i685[7]
  return i684
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i686 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i687 = data
  var i689 = i687[0]
  var i688 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i689.length; i += 1) {
    i688.add(request.d('TMPro.TMP_Style', i689[i + 0]));
  }
  i686.m_StyleList = i688
  return i686
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i692 = root || request.c( 'TMPro.TMP_Style' )
  var i693 = data
  i692.m_Name = i693[0]
  i692.m_HashCode = i693[1]
  i692.m_OpeningDefinition = i693[2]
  i692.m_ClosingDefinition = i693[3]
  i692.m_OpeningTagArray = i693[4]
  i692.m_ClosingTagArray = i693[5]
  i692.m_OpeningTagUnicodeArray = i693[6]
  i692.m_ClosingTagUnicodeArray = i693[7]
  return i692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i695 = data
  var i697 = i695[0]
  var i696 = []
  for(var i = 0; i < i697.length; i += 1) {
    i696.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i697[i + 0]) );
  }
  i694.files = i696
  i694.componentToPrefabIds = i695[1]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i701 = data
  i700.path = i701[0]
  request.r(i701[1], i701[2], 0, i700, 'unityObject')
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i703 = data
  var i705 = i703[0]
  var i704 = []
  for(var i = 0; i < i705.length; i += 1) {
    i704.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i705[i + 0]) );
  }
  i702.scriptsExecutionOrder = i704
  var i707 = i703[1]
  var i706 = []
  for(var i = 0; i < i707.length; i += 1) {
    i706.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i707[i + 0]) );
  }
  i702.sortingLayers = i706
  var i709 = i703[2]
  var i708 = []
  for(var i = 0; i < i709.length; i += 1) {
    i708.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i709[i + 0]) );
  }
  i702.cullingLayers = i708
  i702.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i703[3], i702.timeSettings)
  i702.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i703[4], i702.physicsSettings)
  i702.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i703[5], i702.physics2DSettings)
  i702.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i703[6], i702.qualitySettings)
  i702.enableRealtimeShadows = !!i703[7]
  i702.enableAutoInstancing = !!i703[8]
  i702.enableDynamicBatching = !!i703[9]
  i702.lightmapEncodingQuality = i703[10]
  i702.desiredColorSpace = i703[11]
  var i711 = i703[12]
  var i710 = []
  for(var i = 0; i < i711.length; i += 1) {
    i710.push( i711[i + 0] );
  }
  i702.allTags = i710
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i715 = data
  i714.name = i715[0]
  i714.value = i715[1]
  return i714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i719 = data
  i718.id = i719[0]
  i718.name = i719[1]
  i718.value = i719[2]
  return i718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i723 = data
  i722.id = i723[0]
  i722.name = i723[1]
  return i722
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i725 = data
  i724.fixedDeltaTime = i725[0]
  i724.maximumDeltaTime = i725[1]
  i724.timeScale = i725[2]
  i724.maximumParticleTimestep = i725[3]
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i727 = data
  i726.gravity = new pc.Vec3( i727[0], i727[1], i727[2] )
  i726.defaultSolverIterations = i727[3]
  i726.bounceThreshold = i727[4]
  i726.autoSyncTransforms = !!i727[5]
  i726.autoSimulation = !!i727[6]
  var i729 = i727[7]
  var i728 = []
  for(var i = 0; i < i729.length; i += 1) {
    i728.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i729[i + 0]) );
  }
  i726.collisionMatrix = i728
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i733 = data
  i732.enabled = !!i733[0]
  i732.layerId = i733[1]
  i732.otherLayerId = i733[2]
  return i732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i735 = data
  request.r(i735[0], i735[1], 0, i734, 'material')
  i734.gravity = new pc.Vec2( i735[2], i735[3] )
  i734.positionIterations = i735[4]
  i734.velocityIterations = i735[5]
  i734.velocityThreshold = i735[6]
  i734.maxLinearCorrection = i735[7]
  i734.maxAngularCorrection = i735[8]
  i734.maxTranslationSpeed = i735[9]
  i734.maxRotationSpeed = i735[10]
  i734.baumgarteScale = i735[11]
  i734.baumgarteTOIScale = i735[12]
  i734.timeToSleep = i735[13]
  i734.linearSleepTolerance = i735[14]
  i734.angularSleepTolerance = i735[15]
  i734.defaultContactOffset = i735[16]
  i734.autoSimulation = !!i735[17]
  i734.queriesHitTriggers = !!i735[18]
  i734.queriesStartInColliders = !!i735[19]
  i734.callbacksOnDisable = !!i735[20]
  i734.reuseCollisionCallbacks = !!i735[21]
  i734.autoSyncTransforms = !!i735[22]
  var i737 = i735[23]
  var i736 = []
  for(var i = 0; i < i737.length; i += 1) {
    i736.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i737[i + 0]) );
  }
  i734.collisionMatrix = i736
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i741 = data
  i740.enabled = !!i741[0]
  i740.layerId = i741[1]
  i740.otherLayerId = i741[2]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i743 = data
  var i745 = i743[0]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i745[i + 0]) );
  }
  i742.qualityLevels = i744
  var i747 = i743[1]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( i747[i + 0] );
  }
  i742.names = i746
  i742.shadows = i743[2]
  i742.anisotropicFiltering = i743[3]
  i742.antiAliasing = i743[4]
  i742.lodBias = i743[5]
  i742.shadowCascades = i743[6]
  i742.shadowDistance = i743[7]
  i742.shadowmaskMode = i743[8]
  i742.shadowProjection = i743[9]
  i742.shadowResolution = i743[10]
  i742.softParticles = !!i743[11]
  i742.softVegetation = !!i743[12]
  i742.activeColorSpace = i743[13]
  i742.desiredColorSpace = i743[14]
  i742.masterTextureLimit = i743[15]
  i742.maxQueuedFrames = i743[16]
  i742.particleRaycastBudget = i743[17]
  i742.pixelLightCount = i743[18]
  i742.realtimeReflectionProbes = !!i743[19]
  i742.shadowCascade2Split = i743[20]
  i742.shadowCascade4Split = new pc.Vec3( i743[21], i743[22], i743[23] )
  i742.streamingMipmapsActive = !!i743[24]
  i742.vSyncCount = i743[25]
  i742.asyncUploadBufferSize = i743[26]
  i742.asyncUploadTimeSlice = i743[27]
  i742.billboardsFaceCameraPosition = !!i743[28]
  i742.shadowNearPlaneOffset = i743[29]
  i742.streamingMipmapsMemoryBudget = i743[30]
  i742.maximumLODLevel = i743[31]
  i742.streamingMipmapsAddAllCameras = !!i743[32]
  i742.streamingMipmapsMaxLevelReduction = i743[33]
  i742.streamingMipmapsRenderersPerFrame = i743[34]
  i742.resolutionScalingFixedDPIFactor = i743[35]
  i742.streamingMipmapsMaxFileIORequests = i743[36]
  i742.currentQualityLevel = i743[37]
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i753 = data
  i752.weight = i753[0]
  i752.vertices = i753[1]
  i752.normals = i753[2]
  i752.tangents = i753[3]
  return i752
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i754 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i755 = data
  i754.xPlacement = i755[0]
  i754.yPlacement = i755[1]
  i754.xAdvance = i755[2]
  i754.yAdvance = i755[3]
  return i754
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useUInt32IndexFormat":2,"vertexCount":3,"aabb":4,"streams":5,"vertices":6,"subMeshes":7,"bindposes":8,"blendShapes":9},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23},"Luna.Unity.DTO.UnityEngine.Components.Light":{"enabled":0,"type":1,"color":2,"cullingMask":6,"intensity":7,"range":8,"spotAngle":9,"shadows":10,"shadowNormalBias":11,"shadowBias":12,"shadowStrength":13,"shadowResolution":14,"lightmapBakeType":15,"renderMode":16,"cookie":17,"cookieSize":19},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"usedBatchUniforms":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"compiledForWebGL2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"24":[25],"26":[25],"27":[25],"28":[25],"29":[25],"30":[25],"31":[32],"33":[13],"34":[7],"35":[7],"36":[7],"37":[7],"38":[7],"39":[7],"40":[7],"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[42],"49":[42],"50":[42],"51":[42],"52":[42],"53":[42],"54":[42],"55":[13],"56":[3],"57":[58],"59":[58],"60":[61],"62":[7],"63":[64],"65":[64],"66":[61],"67":[61],"68":[60],"69":[70,61],"71":[61],"72":[60],"73":[61],"74":[61],"75":[61],"76":[61],"77":[61],"78":[61],"79":[61],"80":[61],"81":[61],"82":[70,61],"83":[61],"84":[61],"85":[61],"86":[61],"87":[70,61],"88":[61],"89":[90],"91":[90],"92":[90],"93":[90],"94":[13],"95":[13],"96":[61],"97":[3,61],"98":[61,70],"99":[61],"100":[70,61],"101":[3],"102":[70,61],"103":[61],"104":[64]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.BoxCollider","UnityEngine.Shader","UnityEngine.Rigidbody","UnityEngine.Texture2D","UnityEngine.MonoBehaviour","TestNewPool","UnityEngine.GameObject","TestObserver","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.Light","UnityEngine.Cubemap","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Canvas","UnityEngine.RectTransform","Projectile","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.CanvasRenderer","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.CanvasScaler","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.21f1";

Deserializers.productName = "CustomEditor";

Deserializers.lunaInitializationTime = "12/10/2024 11:26:36";

Deserializers.lunaDaysRunning = "81.2";

Deserializers.lunaVersion = "6.1.1";

Deserializers.lunaSHA = "0e5fe40dac2609ba85f99b0ada986fd2fc86398d";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "14896";

Deserializers.projectId = "f5d66c6aa1846664ab26f35314a9c955";

Deserializers.packagesInfo = "com.unity.textmeshpro: 3.0.6\ncom.unity.timeline: 1.7.6\ncom.unity.ugui: 1.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1789";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4018";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, particle-system";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.CustomEditor";

Deserializers.disableAntiAliasing = true;

Deserializers.preferWebGl2 = false;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "d7580c87-d349-44c9-a4e8-aac1b36ed767";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","Services","Core","Internal","UnityServicesInitializer","EnableServicesInitializationAsync"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","Services","CloudSave","CloudSaveInitializer","InitializeOnLoad"],["Unity","Services","CloudSave","Internal","Scheduler","ThreadHelper","Init"],["Unity","Services","CloudSave","Internal","Scheduler","EngineStateHelper","Init"],["Unity","Services","Core","Registration","CorePackageInitializer","InitializeOnLoad"],["Unity","Services","Authentication","PlayerAccounts","PlayerAccountsPackageInitializer","InitializeOnLoad"],["Unity","Services","Authentication","AuthenticationPackageInitializer","InitializeOnLoad"],["Unity","Services","Core","Environments","Client","Scheduler","EngineStateHelper","Init"],["Unity","Services","Core","Environments","Client","Scheduler","ThreadHelper","Init"],["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["Unity","Services","Core","Internal","TaskAsyncOperation","SetScheduler"]],[["Unity","Services","Core","Internal","UnityServicesInitializer","CreateStaticInstance"]],[["Unity","Services","CloudSave","Internal","Http","JsonHelpers","RegisterTypesForAOT"],["Unity","Services","Core","Environments","Client","Http","JsonHelpers","RegisterTypesForAOT"]],[["Unity","Services","Core","UnityThreadUtils","CaptureUnityThreadInfo"],["UnityEngine","ResourceManagement","ResourceProviders","AssetBundleProvider","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

