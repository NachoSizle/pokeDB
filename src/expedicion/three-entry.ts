// Three.js r180 tree-shaken para la ficha (perf-4): solo los
// símbolos que usan app-2/app-3 + GLTFLoader + DRACOLoader,
// expuestos como global THREE (los scripts fieles lo esperan
// así). Se compila y minifica en prebuild con Bun.build a
// public/expedicion/three.min.js; sustituye al three.js r147
// vendorizado + gltf-loader.min.js separados (~650 KB -> ~590 KB
// raw, y un solo archivo lazy). Los cambios de API r147->r180
// (luces físicas xπ, opaque_fragment, vMapUv, colorSpace) están
// aplicados en app-2/app-3 con equivalencia de color medida.
import {
  Scene, PerspectiveCamera, AmbientLight, DirectionalLight, PointLight,
  Mesh, Group, BufferGeometry, BufferAttribute, Points, PointsMaterial,
  MeshBasicMaterial, MeshStandardMaterial, CanvasTexture, Color, Vector3,
  Quaternion, Matrix4, Clock, WebGLRenderer, AnimationMixer, TorusGeometry,
  CylinderGeometry, CircleGeometry, DoubleSide, FrontSide, RepeatWrapping,
  ClampToEdgeWrapping, LinearFilter, LinearMipmapLinearFilter,
  NormalBlending, AdditiveBlending, NoToneMapping, LoopRepeat,
  SRGBColorSpace, LinearSRGBColorSpace,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

(globalThis as Record<string, unknown>).THREE = {
  Scene, PerspectiveCamera, AmbientLight, DirectionalLight, PointLight,
  Mesh, Group, BufferGeometry, BufferAttribute, Points, PointsMaterial,
  MeshBasicMaterial, MeshStandardMaterial, CanvasTexture, Color, Vector3,
  Quaternion, Matrix4, Clock, WebGLRenderer, AnimationMixer, TorusGeometry,
  CylinderGeometry, CircleGeometry, DoubleSide, FrontSide, RepeatWrapping,
  ClampToEdgeWrapping, LinearFilter, LinearMipmapLinearFilter,
  NormalBlending, AdditiveBlending, NoToneMapping, LoopRepeat,
  SRGBColorSpace, LinearSRGBColorSpace, GLTFLoader, DRACOLoader,
};
