import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { useGLTF, useTexture, useAnimations } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Dog = () => {
  useThree(({ camera, gl }) => {
    camera.position.z = 0.55;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const model = useGLTF("/Models/dog.drc.glb");
  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions?.["Take 001"]?.play();
  }, [actions]);

  const [normalMap] = useTexture(["/dog_normals.jpg"]);
  normalMap.flipY = false;
  normalMap.colorSpace = THREE.SRGBColorSpace;

  const [branchMap, branchNormalMap, matcapDefault] = useTexture([
    "/branches_diffuse.jpg",
    "/branches_normals.jpg",
    "/matcap/mat-2.png",
  ]);

  const matcaps = useTexture([
    "/matcap/mat-1.png",
    "/matcap/mat-2.png",
    "/matcap/mat-3.png",
    "/matcap/mat-4.png",
    "/matcap/mat-5.png",
    "/matcap/mat-6.png",
    "/matcap/mat-7.png",
    "/matcap/mat-8.png",
    "/matcap/mat-9.png",
    "/matcap/mat-10.png",
    "/matcap/mat-11.png",
    "/matcap/mat-12.png",
    "/matcap/mat-13.png",
    "/matcap/mat-14.png",
    "/matcap/mat-15.png",
    "/matcap/mat-16.png",
    "/matcap/mat-17.png",
    "/matcap/mat-18.png",
    "/matcap/mat-19.png",
    "/matcap/mat-20.png",
  ]);

  matcaps.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));

  const [
    mat1,
    mat2,
    mat3,
    mat4,
    mat5,
    mat6,
    mat7,
    mat8,
    mat9,
    mat10,
    mat11,
    mat12,
    mat13,
    mat14,
    mat15,
    mat16,
    mat17,
    mat18,
    mat19,
  ] = matcaps;

  const uniforms = useRef({
    uMatcap1: { value: mat19 },
    uMatcap2: { value: mat2 },
    uProgress: { value: 1.0 },
  });

  const applyMatcapShader = (shader) => {
    shader.uniforms.uMatcapTexture1 = uniforms.current.uMatcap1;
    shader.uniforms.uMatcapTexture2 = uniforms.current.uMatcap2;
    shader.uniforms.uProgress = uniforms.current.uProgress;

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
      uniform sampler2D uMatcapTexture1;
      uniform sampler2D uMatcapTexture2;
      uniform float uProgress;
      void main() {
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "vec4 matcapColor = texture2D( matcap, uv );",
      `
      vec4 matcapColor1 = texture2D(uMatcapTexture1, uv);
      vec4 matcapColor2 = texture2D(uMatcapTexture2, uv);

      float transition = smoothstep(
        uProgress - 0.25,
        uProgress,
        (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5
      );

      vec4 matcapColor = mix(matcapColor2, matcapColor1, transition);
      `
    );
  };

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap,
    matcap: mat2,
  });
  dogMaterial.onBeforeCompile = applyMatcapShader;

  const branchMaterial = new THREE.MeshMatcapMaterial({
    map: branchMap,
    normalMap: branchNormalMap,
    matcap: matcapDefault,
  });
  branchMaterial.onBeforeCompile = applyMatcapShader;

  model.scene.traverse((child) => {
    if (child.isMesh) {
      child.material = child.name.includes("DOG")
        ? dogMaterial
        : branchMaterial;
    }
  });

  const dogRef = useRef(model);

  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#section-1",
          endTrigger: "#section-3",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          markers: true,
        },
      })
      .to(dogRef.current.scene.position, { z: "-=0.75", y: "+=0.1" })
      .to(dogRef.current.scene.rotation, { x: `+=${Math.PI / 15}` })
      .to(dogRef.current.scene.rotation, { y: `-=${Math.PI}` }, "sync")
      .to(
        dogRef.current.scene.position,
        { x: "-=0.5", z: "+=0.6", y: "-=0.05" },
        "sync"
      );
  }, []);

  const changeMatcap = (mat) => {
    uniforms.current.uMatcap1.value = mat;
    gsap.to(uniforms.current.uProgress, {
      value: 0,
      duration: 0.3,
      onComplete: () => {
        uniforms.current.uMatcap2.value = mat;
        uniforms.current.uProgress.value = 1;
      },
    });
  };

  useEffect(() => {
    const map = {
      tomorrowland: mat19,
      "navy-pier": mat8,
      "msi-chicago": mat9,
      phone: mat12,
      kikk: mat10,
      kennedy: mat8,
      opera: mat13,
    };

    Object.keys(map).forEach((key) => {
      document
        .querySelector(`.title[img-title="${key}"]`)
        ?.addEventListener("mouseenter", () => changeMatcap(map[key]));
    });

    document
      .querySelector(".titles")
      ?.addEventListener("mouseleave", () => changeMatcap(mat2));
  }, []);

  return (
    <>
      <primitive
        object={model.scene}
        position={[0.25, -0.55, 0]}
        rotation={[0, Math.PI / 3.9, 0]}
      />
      <directionalLight position={[0, 5, 5]} intensity={10} />
    </>
  );
};

export default Dog;
