import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function seededRandom(seedValue) {
  let seed = seedValue >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function createStarField(count) {
  const random = seededRandom(48173);
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const radius = 3.2 + random() * 4.1;
    const z = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const ring = Math.sqrt(1 - z * z);
    positions[index * 3] = Math.cos(angle) * ring * radius;
    positions[index * 3 + 1] = z * radius;
    positions[index * 3 + 2] = Math.sin(angle) * ring * radius;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({
    color: 0x90bac9,
    size: 0.018,
    transparent: true,
    opacity: 0.62,
    sizeAttenuation: true,
    depthWrite: false,
  }));
}

function createNetwork(radius, count, mobile) {
  const points = [];
  const offset = 2 / count;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let index = 0; index < count; index += 1) {
    const y = index * offset - 1 + offset / 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = index * goldenAngle;
    points.push(new THREE.Vector3(
      Math.cos(theta) * ring * radius,
      y * radius,
      Math.sin(theta) * ring * radius,
    ));
  }

  const connections = [];
  const reach = mobile ? 11 : 15;
  const maxDistance = mobile ? 0.44 : 0.34;
  for (let index = 0; index < points.length; index += 1) {
    for (let next = index + 1; next < Math.min(points.length, index + reach); next += 1) {
      if (points[index].distanceToSquared(points[next]) < maxDistance * maxDistance) {
        connections.push(...points[index].toArray(), ...points[next].toArray());
      }
    }
  }

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(connections, 3));
  const lines = new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({
    color: 0x69bfd0,
    transparent: true,
    opacity: 0.065,
    depthWrite: false,
  }));

  const pointGeometry = new THREE.BufferGeometry();
  pointGeometry.setFromPoints(points);
  const nodes = new THREE.Points(pointGeometry, new THREE.PointsMaterial({
    color: 0xb4e5da,
    size: mobile ? 0.021 : 0.018,
    transparent: true,
    opacity: 0.38,
    sizeAttenuation: true,
    depthWrite: false,
  }));
  const group = new THREE.Group();
  group.add(lines, nodes);
  return group;
}

function mapPoint(width, height, lon, lat) {
  return { x: ((lon + 180) / 360) * width, y: ((90 - lat) / 180) * height };
}

function drawGeoPolygon(context, width, height, coordinates, fill, stroke, lineWidth = 1.4) {
  if (!coordinates.length) return;
  context.beginPath();
  coordinates.forEach(([lon, lat], index) => {
    const point = mapPoint(width, height, lon, lat);
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.closePath();
  if (fill) { context.fillStyle = fill; context.fill(); }
  if (stroke) { context.strokeStyle = stroke; context.lineWidth = lineWidth; context.stroke(); }
}

function createWorldTexture(mobile) {
  const canvas = document.createElement('canvas');
  canvas.width = mobile ? 1024 : 2048;
  canvas.height = canvas.width / 2;
  const context = canvas.getContext('2d');
  const { width, height } = canvas;
  const ocean = context.createLinearGradient(0, 0, width, height);
  ocean.addColorStop(0, '#102f42');
  ocean.addColorStop(0.48, '#0b2638');
  ocean.addColorStop(1, '#071c2d');
  context.fillStyle = ocean;
  context.fillRect(0, 0, width, height);

  context.lineWidth = 1;
  context.strokeStyle = 'rgba(116, 185, 198, 0.16)';
  for (let lon = -150; lon <= 180; lon += 30) {
    context.beginPath();
    for (let lat = -88; lat <= 90; lat += 3) {
      const point = mapPoint(width, height, lon, lat);
      if (lat === -88) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const point = mapPoint(width, height, -180, lat);
    context.beginPath();
    context.moveTo(0, point.y);
    context.lineTo(width, point.y);
    context.stroke();
  }
  context.strokeStyle = 'rgba(176, 226, 213, 0.27)';
  context.lineWidth = 1.5;
  const equator = mapPoint(width, height, -180, 0);
  context.beginPath();
  context.moveTo(0, equator.y);
  context.lineTo(width, equator.y);
  context.stroke();

  const land = 'rgba(62, 139, 137, 0.91)';
  const coast = 'rgba(139, 213, 198, 0.75)';
  const continents = [
    [[-168,72],[-157,70],[-151,73],[-142,71],[-136,66],[-130,62],[-128,57],[-124,52],[-124,47],[-122,42],[-117,33],[-111,31],[-106,29],[-101,25],[-97,18],[-91,18],[-87,21],[-83,23],[-80,27],[-80,31],[-77,35],[-75,39],[-70,42],[-66,46],[-62,50],[-59,55],[-62,60],[-68,63],[-75,67],[-85,70],[-98,74],[-112,73],[-126,72],[-140,69],[-152,66],[-162,67],[-168,72]],
    [[-168,65],[-160,60],[-153,57],[-146,58],[-141,61],[-143,65],[-151,68],[-160,70],[-166,69],[-168,65]],
    [[-52,60],[-43,60],[-35,64],[-29,72],[-34,80],[-42,84],[-52,82],[-59,76],[-62,69],[-58,64],[-52,60]],
    [[-81,12],[-75,10],[-69,11],[-63,9],[-57,5],[-50,1],[-45,-5],[-39,-12],[-45,-20],[-49,-27],[-54,-35],[-61,-42],[-66,-51],[-71,-55],[-75,-48],[-74,-38],[-72,-28],[-75,-18],[-79,-7],[-81,2],[-81,12]],
    [[-11,36],[-10,43],[-6,48],[-9,53],[-5,57],[2,58],[8,55],[13,56],[19,60],[28,61],[37,65],[49,68],[62,70],[77,73],[97,74],[117,71],[137,68],[151,62],[164,59],[178,56],[180,49],[168,49],[156,52],[149,45],[143,40],[136,36],[131,31],[125,27],[121,22],[115,19],[110,21],[106,17],[104,10],[100,3],[96,9],[92,20],[86,23],[80,9],[76,8],[72,19],[68,25],[59,27],[52,30],[47,36],[42,40],[35,42],[31,47],[25,42],[20,44],[16,47],[11,44],[7,43],[2,42],[-2,43],[-6,40],[-11,36]],
    [[-17,36],[-5,36],[8,37],[20,33],[31,31],[36,23],[43,12],[50,2],[43,-13],[38,-23],[31,-33],[21,-35],[15,-28],[12,-17],[10,-5],[5,4],[-2,5],[-8,10],[-13,16],[-17,22],[-17,36]],
    [[-10,35],[-3,36],[11,35],[20,33],[27,29],[34,30],[42,28],[51,25],[57,18],[52,12],[44,12],[40,16],[35,19],[30,21],[25,22],[18,24],[12,29],[4,33],[-4,34],[-10,35]],
    [[112,-11],[128,-10],[141,-13],[153,-23],[151,-34],[143,-39],[130,-36],[118,-31],[114,-22],[112,-11]],
    [[130,31],[135,33],[141,39],[145,44],[143,39],[139,35],[135,33],[130,31]],
    [[95,5],[105,4],[112,0],[119,-4],[126,-5],[133,-4],[139,-7],[134,-10],[125,-9],[118,-7],[111,-8],[104,-6],[99,-2],[95,5]],
    [[-180,-72],[-150,-70],[-110,-73],[-70,-70],[-30,-74],[10,-72],[50,-75],[90,-72],[130,-74],[160,-70],[180,-72],[180,-90],[-180,-90],[-180,-72]],
  ];
  continents.forEach(polygon => drawGeoPolygon(context, width, height, polygon, land, coast, 1.25));

  const highlight = (coordinates, color, edge) => drawGeoPolygon(context, width, height, coordinates, color, edge, 2.3);
  highlight([[-141,69],[-136,61],[-130,56],[-124,50],[-120,49],[-110,49],[-101,49],[-94,49],[-89,48],[-84,46],[-80,43],[-75,45],[-70,45],[-66,47],[-60,51],[-57,55],[-61,59],[-68,62],[-74,65],[-82,68],[-91,71],[-101,73],[-113,72],[-125,72],[-135,70],[-141,69]],'rgba(100, 183, 158, 0.66)','rgba(189, 234, 182, 0.95)');
  highlight([[-124,49],[-117,49],[-110,49],[-103,49],[-97,49],[-94,48],[-90,47],[-85,46],[-82,43],[-79,43],[-75,45],[-71,45],[-67,47],[-70,42],[-73,40],[-75,37],[-78,35],[-81,31],[-81,27],[-80,25],[-83,25],[-86,30],[-91,29],[-97,26],[-103,29],[-106,31],[-110,31],[-114,32],[-117,33],[-120,37],[-123,42],[-124,49]],'rgba(118, 181, 136, 0.76)','rgba(218, 241, 171, 0.96)');
  highlight([[-8,50],[-6,50],[-5,51],[-3,51],[-1,52],[1,53],[0,55],[-2,57],[-4,58],[-6,56],[-8,55],[-7,53],[-8,50]],'rgba(209, 243, 106, 0.88)','rgba(241, 255, 192, 1)');
  highlight([[68,23],[70,26],[74,31],[78,35],[82,34],[87,30],[91,25],[89,21],[87,18],[83,15],[81,10],[77,7],[73,9],[71,14],[68,19],[68,23]],'rgba(153, 198, 121, 0.82)','rgba(219, 239, 167, 0.98)');

  const mapLocations = [
    ['OTTAWA',-75.6972,45.4215],['WASHINGTON, D.C.',-77.0369,38.9072],['LONDON',-0.1276,51.5072],['NEW DELHI',77.2090,28.6139],
  ];
  mapLocations.forEach(([,lon,lat],index) => {
    const point = mapPoint(width,height,lon,lat);
    context.beginPath();
    context.arc(point.x,point.y,index===2?7:6,0,Math.PI*2);
    context.fillStyle = index===2 ? '#d1f36a' : '#e1f4c4';
    context.shadowColor = index===2 ? 'rgba(209,243,106,.9)' : 'rgba(133,226,205,.85)';
    context.shadowBlur = 15;
    context.fill();
    context.shadowBlur = 0;
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createGlobeGeometry(radius, widthSegments, heightSegments) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let row = 0; row <= heightSegments; row += 1) {
    const latitude = Math.PI / 2 - (row / heightSegments) * Math.PI;
    const cosLatitude = Math.cos(latitude);
    for (let column = 0; column <= widthSegments; column += 1) {
      const longitude = -Math.PI + (column / widthSegments) * Math.PI * 2;
      positions.push(
        radius * cosLatitude * Math.sin(longitude),
        radius * Math.sin(latitude),
        radius * cosLatitude * Math.cos(longitude),
      );
      uvs.push(column / widthSegments, 1 - row / heightSegments);
    }
  }
  for (let row = 0; row < heightSegments; row += 1) {
    for (let column = 0; column < widthSegments; column += 1) {
      const a = row * (widthSegments + 1) + column;
      const b = a + widthSegments + 1;
      const d = a + 1;
      const c = b + 1;
      indices.push(a,b,d,b,c,d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function geoToSphere(latitude, longitude, radius) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(
    radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  );
}

function createLocationLabel(country, city, accent, mobile) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  context.fillStyle = 'rgba(5, 23, 36, 0.92)';
  context.fillRect(2,2,508,124);
  context.strokeStyle = accent;
  context.lineWidth = 3;
  context.strokeRect(2,2,508,124);
  context.fillStyle = accent;
  context.fillRect(2,2,8,124);
  context.font = `700 ${mobile ? 38 : 27}px Segoe UI, Arial, sans-serif`;
  context.letterSpacing = '2px';
  context.fillText(country, 29, 52, 455);
  context.fillStyle = '#a9c1cb';
  context.font = `500 ${mobile ? 29 : 22}px Segoe UI, Arial, sans-serif`;
  context.letterSpacing = '1px';
  context.fillText(city, 29, 91, 455);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));
  sprite.scale.set(country.length > 12 ? (mobile?1.8:1.42) : (mobile?1.6:1.25), mobile?0.46:0.31, 1);
  return sprite;
}

function createLocationMarkers(mobile) {
  const group = new THREE.Group();
  const beaconMaterials = [
    new THREE.MeshBasicMaterial({color:0xd1f36a}),
    new THREE.MeshBasicMaterial({color:0xd1f36a}),
    new THREE.MeshBasicMaterial({color:0x89dce1}),
    new THREE.MeshBasicMaterial({color:0xd1f36a}),
  ];
  const ringColors = [0xd1f36a,0xd1f36a,0x89dce1,0xd1f36a];
  const entries = [
    {country:'CANADA',city:'OTTAWA',lat:45.4215,lon:-75.6972,offset:[0.43,0.31,0.14]},
    {country:'UNITED STATES',city:'WASHINGTON, D.C.',lat:38.9072,lon:-77.0369,offset:[0.45,-0.29,0.16]},
    {country:'UNITED KINGDOM',city:'LONDON',lat:51.5072,lon:-0.1276,offset:[0.58,0.08,0.12]},
    {country:'INDIA',city:'NEW DELHI',lat:28.6139,lon:77.2090,offset:[-0.48,-0.3,0.12]},
  ];
  const beacons = [];
  const labels = [];
  entries.forEach((entry,index) => {
    const point = geoToSphere(entry.lat,entry.lon,1.53);
    const normal = point.clone().normalize();
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(mobile?0.043:0.05,12,10),beaconMaterials[index]);
    beacon.position.copy(point);
    group.add(beacon);
    beacons.push(beacon);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(mobile?0.085:0.095,0.006,7,36),
      new THREE.MeshBasicMaterial({color:ringColors[index],transparent:true,opacity:0.85,depthWrite:false}),
    );
    halo.position.copy(point);
    halo.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    group.add(halo);

    const offset = new THREE.Vector3(...entry.offset);
    if (mobile) offset.x += index < 2 ? -0.42 : 0.42;
    const labelPosition = point.clone().add(offset).add(normal.clone().multiplyScalar(0.08));
    const leaderGeometry = new THREE.BufferGeometry().setFromPoints([point.clone().add(normal.clone().multiplyScalar(0.015)),labelPosition]);
    const leader = new THREE.Line(leaderGeometry,new THREE.LineBasicMaterial({color:ringColors[index],transparent:true,opacity:0.82,depthTest:false,depthWrite:false}));
    group.add(leader);
    const label = createLocationLabel(entry.country,entry.city,index===2?'#89dce1':'#d1f36a',mobile);
    label.position.copy(labelPosition);
    group.add(label);
    labels.push({marker:beacon,leader,label,worldPosition:new THREE.Vector3()});
  });
  return {group,beacons,labels};
}

function createWorldGlobe(mobile) {
  const group = new THREE.Group();
  const geometry = createGlobeGeometry(1.5,mobile?64:112,mobile?40:72);
  const texture = createWorldTexture(mobile);
  const surface = new THREE.Mesh(geometry,new THREE.MeshPhysicalMaterial({
    map:texture,
    metalness:0.16,
    roughness:0.53,
    clearcoat:0.78,
    clearcoatRoughness:0.36,
    emissive:0x071e2a,
    emissiveIntensity:0.28,
  }));
  group.add(surface);
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.57,mobile?40:64,mobile?32:48),
    new THREE.MeshBasicMaterial({color:0x53b9c8,transparent:true,opacity:0.1,side:THREE.BackSide,depthWrite:false}),
  );
  group.add(atmosphere);
  group.add(createNetwork(1.515,mobile?220:420,mobile));
  const locations=createLocationMarkers(mobile);
  group.add(locations.group);
  return {group,beacons:locations.beacons,labels:locations.labels};
}

function createOrbit(radius, tilt, color, opacity, tube = 0.009) {
  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 7, 180),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }),
  );
  orbit.rotation.set(tilt, 0.22, -0.19);
  return orbit;
}

export default function ForzaWorld() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const mobile = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile, powerPreference: 'high-performance' });
    } catch {
      host.classList.add('is-fallback');
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5));
    renderer.setClearColor(0x071827, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.className = 'forza-world-canvas';
    host.appendChild(renderer.domElement);
    host.classList.add('webgl-ready');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 8.4);

    const ambient = new THREE.HemisphereLight(0xc9edf0, 0x071523, 1.85);
    scene.add(ambient);
    const fill = new THREE.AmbientLight(0x6095a2, 0.5);
    scene.add(fill);
    const keyLight = new THREE.PointLight(0x86d5d3, 23, 12, 2);
    keyLight.position.set(3.1, 2.4, 4.2);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xd1f36a, 14, 10, 2);
    rimLight.position.set(-3.2, -1.4, 2.6);
    scene.add(rimLight);
    const blueLight = new THREE.PointLight(0x307fa6, 17, 12, 2);
    blueLight.position.set(-2, 2.2, -3);
    scene.add(blueLight);

    const rig = new THREE.Group();
    const tilt = new THREE.Group();
    const spin = new THREE.Group();
    scene.add(rig);
    rig.add(tilt);
    tilt.add(spin);

    const world = createWorldGlobe(mobile);
    spin.add(world.group);
    spin.add(createOrbit(1.89, 1.05, 0x80d0d8, 0.5, 0.009));
    spin.add(createOrbit(2.06, 0.61, 0xd1f36a, 0.38, 0.007));
    spin.add(createOrbit(2.22, 1.31, 0x508aa8, 0.22, 0.006));
    const stars = createStarField(mobile ? 250 : 500);
    scene.add(stars);

    const scrollState = { progress: 0 };
    let scrollTween;
    if (!reducedMotion) {
      scrollTween = gsap.to(scrollState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#opening',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = event => {
      if (mobile || reducedMotion) return;
      const bounds = host.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => { pointer.targetX = 0; pointer.targetY = 0; };
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let width = 0;
    let height = 0;
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      width = bounds.width;
      height = bounds.height;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let isVisible = true;
    let pageIsVisible = !document.hidden;
    const draw = () => {
      if (!width || !height) return;
      const progress = scrollState.progress;
      if (!reducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.045;
        pointer.y += (pointer.targetY - pointer.y) * 0.045;
        tilt.rotation.y = pointer.x * 0.18;
        tilt.rotation.x = -pointer.y * 0.12;
        spin.rotation.y += 0.00072;
        spin.rotation.z += 0.00035;
        world.beacons.forEach((beacon,index) => {
          const pulse = 1 + Math.sin(performance.now() * 0.0025 + index * 1.7) * 0.16;
          beacon.scale.setScalar(pulse);
        });
        world.labels.forEach(({marker,leader,label,worldPosition}) => {
          marker.getWorldPosition(worldPosition);
          const facingViewer = worldPosition.z > -0.02;
          leader.visible = facingViewer;
          label.visible = facingViewer;
        });
        stars.rotation.y += 0.0001;
        rig.position.y = -progress * 0.6;
        rig.position.z = -progress * 1.05;
        rig.rotation.z = progress * 0.16;
        rig.scale.setScalar(1 - progress * 0.16);
      }
      renderer.render(scene, camera);
    };
    const updateLoop = () => {
      if (!reducedMotion && isVisible && pageIsVisible) renderer.setAnimationLoop(draw);
      else renderer.setAnimationLoop(null);
      if (reducedMotion || !isVisible || !pageIsVisible) draw();
    };
    const visibilityObserver = new IntersectionObserver(entries => {
      isVisible = entries[0]?.isIntersecting ?? true;
      updateLoop();
    }, { threshold: 0.01 });
    visibilityObserver.observe(host);
    const onVisibilityChange = () => {
      pageIsVisible = !document.hidden;
      updateLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    updateLoop();

    return () => {
      renderer.setAnimationLoop(null);
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse(object => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(material => material.dispose());
        else object.material?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(material => material.map?.dispose());
        else object.material?.map?.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      host.classList.remove('webgl-ready');
    };
  }, []);

  return <div className="forza-world" ref={hostRef} role="img" aria-label="A rotating world map with location markers for Canada, the United States, the United Kingdom, and India"><div className="world-fallback" aria-hidden="true"><i/><i/><i/><svg className="world-map-fallback" viewBox="0 0 360 180"><path className="fallback-land" d="M23 36 37 24 56 27 68 35 75 47 71 58 83 69 79 78 68 76 64 65 54 61 45 54 37 50 30 46ZM84 78 91 84 93 95 101 103 98 115 93 130 87 144 82 133 84 117 80 104 81 91ZM154 43 166 37 179 40 191 44 205 43 217 48 230 44 245 46 260 53 277 56 288 64 279 72 265 71 255 79 245 82 235 77 224 80 215 72 204 73 196 67 185 68 178 61 168 60 160 53ZM169 71 182 70 190 78 187 88 181 99 177 112 170 122 165 113 166 100 160 91 163 81ZM283 111 296 108 309 113 313 121 305 128 291 126 283 120Z"/><path className="fallback-country canada" d="M25 43 38 31 53 32 65 39 70 48 62 55 52 54 44 51 35 49Z"/><path className="fallback-country usa" d="M43 51 53 54 63 56 70 53 75 61 69 68 65 76 58 74 54 69 48 68 43 63Z"/><path className="fallback-country uk" d="m158 48 4-2 3 3-2 6-4 1-2-4Z"/><path className="fallback-country india" d="m224 66 7 1 5 5-3 8-5 8-4-5-2-8Z"/><g className="fallback-pins"><circle cx="56" cy="44" r="2.5"/><circle cx="59" cy="62" r="2.5"/><circle cx="162" cy="51" r="2.5"/><circle cx="230" cy="74" r="2.5"/></g></svg></div></div>;
}
